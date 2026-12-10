"
GtGemStoneSession represents an individual session and connection to a running GemStone DB (instance).

There may be multiple sessions to the same GemStone instance.

GtGemStoneSessions instances are normally managed through a {{gtClass:GtGemStoneSessionRegistry}}.

### Notes

It looks like a GemStone session ({{gtClass:GsSession}}) is independent of a RSR connection ({{gtClass:RsrConnection}}).  If a RsrConnection is disconnected it can be reconnected on top of the same session.  For now, we are keeping a 1-to-1 relationship between a GsSession and RsrConnection.
"
Class {
	#name : #GtGemStoneSession,
	#superclass : #Object,
	#instVars : [
		'registry',
		'connection',
		'evaluator',
		'connector',
		'mutex',
		'sessionId',
		'transactionMode',
		'gt4gemstoneVersion',
		'cacheName',
		'autoCommit',
		'codeSync',
		'logEmitter',
		'activeAsyncExecutions',
		'isBookmarked',
		'lifecycleHandlers',
		'sessionNrsString',
		'sessionParameters',
		'connectionRecord',
		'endedConnectionRecords'
	],
	#category : #'GToolkit-GemStone-Pharo-Client'
}

{ #category : #accessing }
GtGemStoneSession class >> displayNameFor: aString [

	^ (aString endsWith: ':default')
		ifTrue: [ aString copyFrom: 1 to: aString size - 8 ]
		ifFalse: [ aString ]
]

{ #category : #logging }
GtGemStoneSession class >> logMessage: aString [ 
	"For now a basic logging both to the terminal and to the debug log."
	Smalltalk  logStdOutDuring: [ :stderr|
		stderr
			cr; nextPutAll: aString; cr ].
	Smalltalk  logDuring: [ :logger|
		logger
			nextPutAll: 'THERE_BE_DRAGONS_HERE'; cr;
			nextPutAll: aString; cr.
		" write some type of separator"
		logger nextPutAll: (String new: 79 withAll: $- ); cr; cr ].
]

{ #category : #actions }
GtGemStoneSession >> abortTransaction [
	"Abort the current transaction.
	autoCommit is always false for this operation"

	self isRunning ifFalse: [ 
		Error signal: 'Session not running' ].
		
	self executeAboutToAbortHandlers ifFalse: [ ^self ].

	self basicAbortTransaction.
	self announce: (GtGemStoneSessionAbortedAnnouncement session: self).
]

{ #category : #accessing }
GtGemStoneSession >> activeAsyncExecutions [
	^ activeAsyncExecutions
]

{ #category : #'adding/removing' }
GtGemStoneSession >> addAsyncExecution: anAsyncExecution [
	activeAsyncExecutions add: anAsyncExecution
]

{ #category : #private }
GtGemStoneSession >> announce: anAnnouncement [

	registry ifNotNil: [ 
		registry announce: anAnnouncement]
]

{ #category : #private }
GtGemStoneSession >> announceDisconnection [

	self announceDisconnectionOf: connectionRecord

]

{ #category : #private }
GtGemStoneSession >> announceDisconnectionOf: aConnectionRecord [

	registry ifNotNil: [ registry addEndedConnectionRecord: aConnectionRecord ].
	self announce: (GtGemStoneSessionDisconnectedAnnouncement
		session: self
		connectionRecord: aConnectionRecord)

]

{ #category : #private }
GtGemStoneSession >> archiveConnectionRecord [

	connectionRecord addFirstTo: endedConnectionRecords.
	[ endedConnectionRecords size > self maxEndedConnectionRecords ]
		whileTrue: [ endedConnectionRecords removeLast ].
	connectionRecord := GtGemStoneSessionNoConnectionRecord new

]

{ #category : #converting }
GtGemStoneSession >> asExplicitSessionIdentifier [

	^ GtGemStoneExplicitSessionIdentifier sessionName: self name
]

{ #category : #converting }
GtGemStoneSession >> asGemStoneSession [

	^ self
]

{ #category : #converting }
GtGemStoneSession >> asGemStoneSessionIdentifier [

	^ GtGemStoneExplicitSessionIdentifier sessionName: self name
]

{ #category : #testing }
GtGemStoneSession >> autoCommitEnabled [

	^ autoCommit
]

{ #category : #private }
GtGemStoneSession >> autoCommitIfRequired [

	autoCommit ifTrue: [ self commitTransactionWithErrorChecking ]
]

{ #category : #private }
GtGemStoneSession >> autoCommitPromise: aGtRsrEvaluatorPromise [
	"Commit the receiver.
	Even though the promise has requested auto-commit, only do it if autoCommit has been successfully enabled"

	autoCommit ifTrue: [ 
		[ self commitTransactionWithErrorChecking ] ensure:[ 
			(GtGemStoneSessionAutoCommitSignal
				session: self
				promise: aGtRsrEvaluatorPromise)
					emit ] ]
]

{ #category : #actions }
GtGemStoneSession >> basicAbortTransaction [
	(self scriptEvaluation
		script: 'System abortTransaction. nil';
		autoCommit: false;
		returnPrimitiveOnly) evaluateAndWait.
]

{ #category : #actions }
GtGemStoneSession >> basicCommitTransaction [
	^ (self scriptEvaluation
		script: 'System commitTransaction';
		autoCommit: false;
		returnPrimitiveOnly) evaluateAndWait
]

{ #category : #configure }
GtGemStoneSession >> beDefaultSession [

	registry defaultSession: self.
]

{ #category : #actions }
GtGemStoneSession >> bookmark [
	isBookmarked := true
]

{ #category : #accessing }
GtGemStoneSession >> cacheName [

	^ cacheName ifNil:
		[ cacheName := (self scriptEvaluation
			script: 'System getSharedCacheAttributes at: #cacheName';
			returnPrimitiveOnly) evaluateAndWait ]

]

{ #category : #accessing }
GtGemStoneSession >> cacheName: aString [

	self evaluateAndWait: 'System cacheName: ''', aString, ''''.
	cacheName := nil.
]

{ #category : #testing }
GtGemStoneSession >> canPostponeAutoLogout [

	^ connectionRecord canPostponeAutoLogout

]

{ #category : #testing }
GtGemStoneSession >> cleanupAsyncExecutionsOnConnect [
	"If the sessions terminated in a bad state, ensure
	we do not have any async executions that were terminated 
	but not removed"
	
	self hasRegisteredAsyncExecution ifTrue: [
		activeAsyncExecutions copy do: [ :anAsyncExecution |
			anAsyncExecution promiseResolution isResolutionProcessDone 
				ifTrue: [
					activeAsyncExecutions 
						remove: anAsyncExecution 
						ifAbsent: [ ] ] ] ].
]

{ #category : #configure }
GtGemStoneSession >> clearAutoCommit [
	"Clear the auto-commit flag"

	autoCommit := false.
]

{ #category : #actions }
GtGemStoneSession >> close [

	self closeBecause: (GtGemStoneRequestedDisconnectionReason time: self currentTime)

]

{ #category : #actions }
GtGemStoneSession >> closeBecause: aDisconnectionReason [

	connection ifNil: [ ^ self ].

	self unsubscribeFromConnection.
	self recordDisconnectionReason: aDisconnectionReason.
	connection close.
	connection := evaluator := nil.
	(registry notNil and: [ self isBookmarked not ]) ifTrue: [
		registry removeSession: self ].

	self announceDisconnection

]

{ #category : #accessing }
GtGemStoneSession >> codeSync [

	^ codeSync ifNil: [ 
		codeSync := GtGemStoneSessionCodeSync gtSession: self ]
]

{ #category : #'accessing - code sync' }
GtGemStoneSession >> codeSyncEnabled [
	^ codeSync isNotNil and: [ codeSync enabled ]
]

{ #category : #actions }
GtGemStoneSession >> commitTransaction [
	| commitResult |
	self isRunning ifFalse: [ 
		Error signal: 'Session not running' ].
		
	self executeAboutToCommitHandlers ifFalse: [ ^self ].
	
	commitResult := self basicCommitTransaction.
	commitResult ifTrue: [ 
		self announce: (GtGemStoneSessionCommittedAnnouncement session: self) ].
	
	^ commitResult
]

{ #category : #actions }
GtGemStoneSession >> commitTransactionWithErrorChecking [
	| commitResult |
	
	commitResult := self commitTransaction.
	^ commitResult ifFalse: [
		GtGemStoneSessionCommitFailedError new
			gemStoneSession: self;
			signal ]
]

{ #category : #actions }
GtGemStoneSession >> connect [
	"Connect to GemStone and establish a RSR session"

	| session |
	(connection isNotNil and: [ connection isOpen ]) ifTrue: [ ^ self ].

	self resetSessionData.	"The GCI session is established as part of creating the RSR session and then discarded"
	session := connector newSession.
	[ sessionParameters := session sessionParameters.
	sessionNrsString := sessionParameters gemResource asNrsString.
	connection := connector connectionForSession: session.
	self startConnectionRecord ]
		ifCurtailed: [ [ session logoutNbNoError ] on: Error do: [ :error |  ] ].
	session logoutNbNoError.
	session := nil.
	evaluator := GtRsrEvaluatorServiceClient new
			registerWith: connection;
			gtSession: self;
			yourself.
	self subscribeToConnection.
	self runPostConnectActions.
	self retrieveGemDetails.
	self cleanupAsyncExecutionsOnConnect.

	registry ifNotNil: [ registry addSession: self ].

	self announce: (GtGemStoneSessionConnectedAnnouncement session: self)
]

{ #category : #actions }
GtGemStoneSession >> connectAndBookmark [
	self connect.
	self bookmark.
]

{ #category : #actions }
GtGemStoneSession >> connectAsDefault [
	self connect.
	self beDefaultSession.
]

{ #category : #accessing }
GtGemStoneSession >> connection [

	^ connection
]

{ #category : #private }
GtGemStoneSession >> connection: aRsrConnection [

	connection := aRsrConnection
]

{ #category : #accessing }
GtGemStoneSession >> connectionRecord [

	^ connectionRecord

]

{ #category : #accessing }
GtGemStoneSession >> connectionRecords [
	| records |

	records := endedConnectionRecords copy.
	connectionRecord addFirstTo: records.
	^ records

]

{ #category : #accessing }
GtGemStoneSession >> connectionTime [

	^ connectionRecord connectionTime

]

{ #category : #accessing }
GtGemStoneSession >> connector [
	^ connector
]

{ #category : #accessing }
GtGemStoneSession >> connector: aGtGemstoneConnector [

	self assert: [ aGtGemstoneConnector isNull not ].
	connector ifNotNil:
		[ connector unsubscribe: self ].
	connector := aGtGemstoneConnector.
	connector 
		when: GtGemStoneConnectorAnnouncement 
		send: #onConnectorChanged:
		to: self
]

{ #category : #'ui - utils' }
GtGemStoneSession >> contextMenuContent [
	"Answer the default set of actions that can be performed on the receiver"

	^ Array streamContents: [ :stream |
			stream nextPut: (self isRunning
				ifTrue: [ 'Disconnect' -> [ :anElement | self close ] ]
				ifFalse: [ 'Connect' -> [ :anElement | self connect ] ]).
			stream 
				nextPut: 'Commit' -> [ :anElement | self commitTransactionWithErrorChecking ];
				nextPut: 'Abort' -> [ :anElement | self abortTransaction ].
			self isDefaultSession ifFalse:
				[ stream nextPut: 'Be Default' -> [ :anElement | self beDefaultSession ] ].
			stream nextPut: 'Inspect' -> [ :anElement | 
				BlSpace new 
					inPager: (GtInspectorTool forObject: self);
					title: self name;
					showFrom: anElement ] ]
]

{ #category : #'actions - create block evaluation' }
GtGemStoneSession >> createBlockEvaluationFor: aCleanBlock [
	^ self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: autoCommit
]

{ #category : #'actions - create block evaluation' }
GtGemStoneSession >> createBlockEvaluationFor: aCleanBlock autoCommit: aBoolean [

	^ self versionedEvaluator createBlockEvaluationFor: aCleanBlock autoCommit: aBoolean
]

{ #category : #'actions - create block evaluation' }
GtGemStoneSession >> createBlockEvaluationFor: aCleanBlock withArguments: anArray [

	^ self versionedEvaluator createBlockEvaluationFor: aCleanBlock withArguments: anArray
]

{ #category : #'actions - create block evaluation' }
GtGemStoneSession >> createBlockEvaluationFor: aCleanBlock withArguments: anArray autoCommit: aBoolean [

	^ self versionedEvaluator createBlockEvaluationFor: aCleanBlock withArguments: anArray autoCommit: aBoolean
]

{ #category : #'actions - create block evaluation' }
GtGemStoneSession >> createBlockEvaluationFor: aCleanBlock withArguments: anArray serializationStrategy: aSymbol autoCommit: aBoolean [

	^ self versionedEvaluator createBlockEvaluationFor: aCleanBlock withArguments: anArray serializationStrategy: aSymbol autoCommit: aBoolean
]

{ #category : #private }
GtGemStoneSession >> createEvaluationStringFromCleanBlock: aCleanBlock [

	^ self versionedEvaluator createEvaluationStringFromCleanBlock: aCleanBlock
]

{ #category : #private }
GtGemStoneSession >> createEvaluationStringFromCleanBlock: aCleanBlock withArguments: anArray [

	^ self versionedEvaluator createEvaluationStringFromCleanBlock: aCleanBlock withArguments: anArray
]

{ #category : #private }
GtGemStoneSession >> createKeepAlive [

	^ (GtGemStoneKeepAliveSession session: self)
		configureFromConnector: connector;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript [

	^ self createScriptEvaluationFor: remoteScript autoCommit: autoCommit
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		returnLegacy;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript receiver: anObject bindings: remoteBindings autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		returnLegacy;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript receiver: anObject bindings: remoteBindings serializationStrategy: aSymbol autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		serialisationStrategy: aSymbol;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript receiver: anObject frameContext: aFrameContext bindings: remoteBindings serializationStrategy: aSymbol autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		frameContext: aFrameContext;
		bindings: remoteBindings;
		serialisationStrategy: aSymbol;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationFor: remoteScript serializationStrategy: aSymbol autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		serialisationStrategy: aSymbol;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationReturnPrimitiveFor: remoteScript autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		autoCommit: aBoolean;
		returnPrimitiveOnly;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationReturnProxyFor: remoteScript autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		autoCommit: aBoolean;
		returnProxy;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationReturnProxyFor: remoteScript for: anObject bindings: remoteBindings autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		returnProxy;
		autoCommit: aBoolean;
		yourself
]

{ #category : #'actions - create script evaluation' }
GtGemStoneSession >> createScriptEvaluationReturnProxyFor: remoteScript for: anObject inFrameContext: aFrameContext bindings: remoteBindings autoCommit: aBoolean [

	^ self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		frameContext: aFrameContext;
		returnProxy;
		autoCommit: aBoolean;
		yourself
]

{ #category : #accessing }
GtGemStoneSession >> currentFeatures [
	^ GtGemStoneRemoteSessionFeatures forGemStoneSession: self
]

{ #category : #accessing }
GtGemStoneSession >> currentGemLog [

	^ self isBusy
		ifTrue: [ GtGemStoneUnreadGemLog
			fileName: self gemDetails gemLogFileName
			reason: 'The session is busy: its gem log can be read once the current evaluation has finished.' ]
		ifFalse: [ [ self gemDetails readGemLogUsing: self ]
			on: Error
			do: [ :anError | GtGemStoneUnreadGemLog
				fileName: self gemDetails gemLogFileName
				reason: 'The gem log could not be read: ' , anError description ] ]

]

{ #category : #accessing }
GtGemStoneSession >> currentTime [

	^ DateAndTime now

]

{ #category : #'accessing - remote properties' }
GtGemStoneSession >> dbSize [

	^ (self scriptEvaluation
		script: 'SystemRepository fileSize - SystemRepository freeSpace';
		returnPrimitiveOnly) evaluateAndWait
]

{ #category : #ui }
GtGemStoneSession >> dbSizeHumanReadable [

	^ self dbSize humanReadableSIByteSize
]

{ #category : #accessing }
GtGemStoneSession >> disconnectionReason [

	^ connectionRecord disconnectionReason

]

{ #category : #accessing }
GtGemStoneSession >> displayName [
	"Answer the receiver's name.
	The default session doesn't display the session id"

	^ sessionId = 'default'
		ifTrue: [ connector name ]
		ifFalse: [ connector name, ':', sessionId asString ]
]

{ #category : #accessing }
GtGemStoneSession >> endedConnectionRecords [

	^ endedConnectionRecords

]

{ #category : #actions }
GtGemStoneSession >> ensureRunning [
	self isRunning
		ifFalse: [ self connect ]
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript [

	^ (self 
		createScriptEvaluationFor: remoteScript) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor: remoteScript 
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript for: anObject bindings: remoteBindings [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		bindings: remoteBindings
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript for: anObject bindings: remoteBindings autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor:  remoteScript
		receiver: anObject
		bindings: remoteBindings
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript for: anObject bindings: remoteBindings serializationStrategy: aSymbol [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		bindings: remoteBindings
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript for: anObject bindings: remoteBindings serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		bindings: remoteBindings
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript for: anObject inFrameContext: aFrameContext bindings: remoteBindings serializationStrategy: aSymbol [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		frameContext: aFrameContext
		bindings: remoteBindings
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript serializationStrategy: aSymbol [

	^ (self 
		createScriptEvaluationFor: remoteScript
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluate: remoteScript serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor:  remoteScript
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate' }
GtGemStoneSession >> evaluateAndCollect: aString [

	| remoteProxies result |
	result := self evaluateAndWait: ('
		| dictionary targetValue |
		dictionary := Dictionary new.
		targetValue := {1}.
		targetValue doWithIndex: [ :anItem :anIndex |
			dictionary at: anIndex put: anItem ].
		dictionary' format: {aString}).
		
	remoteProxies := result associations sorted: [ :assoc | assoc key ] ascending.
	remoteProxies do: [ :assoc |
		assoc value gtPharoProxyInitializeWithSession: self ].
	
	^ remoteProxies 
		collect: [ :assoc | assoc value asGtBareProxyObject ]
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript [

	^ (self 
		createScriptEvaluationFor: remoteScript) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor: remoteScript 
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript for: anObject bindings: remoteBindings [

	^ (self
		createScriptEvaluationFor: remoteScript 
		receiver: anObject 
		bindings: remoteBindings
		autoCommit: autoCommit) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript for: anObject bindings: remoteBindings autoCommit: aBoolean [

	^ (self
		createScriptEvaluationFor: remoteScript 
		receiver: anObject 
		bindings: remoteBindings
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript for: anObject bindings: remoteBindings serializationStrategy: aSymbol [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		bindings: remoteBindings
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript for: anObject bindings: remoteBindings serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationFor: remoteScript 
		receiver: anObject 
		bindings: remoteBindings
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluateAndWait.
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript serializationStrategy: aSymbol [

	^ (self
		createScriptEvaluationFor:  remoteScript
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWait: remoteScript serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self
		createScriptEvaluationFor:  remoteScript
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		autoCommit: aBoolean) evaluateAndWait.
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript for: anObject bindings: remoteBindings [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		for: anObject
		bindings: remoteBindings
		autoCommit: autoCommit) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript for: anObject bindings: remoteBindings autoCommit: aBoolean [

	^  (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		for: anObject
		bindings: remoteBindings
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript for: anObject inCallFrame: aCallFrame bindings: remoteBindings [

	^ self 
		evaluateAndWaitReturnProxy: remoteScript 
		for: anObject 
		inFrameContext: (aCallFrame ifNotNil: [ 	
			aCallFrame frameEvaluationContext] )
		bindings: remoteBindings
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAndWaitReturnProxy: remoteScript for: anObject inFrameContext: aFrameContext bindings: remoteBindings [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		for: anObject
		inFrameContext: aFrameContext
		bindings: remoteBindings
		autoCommit: autoCommit) evaluateAndWait
]

{ #category : #'actions - evaluate' }
GtGemStoneSession >> evaluateAsRemoteStream: aString [
	^ GtRemoteInspectorListingBufferedStream 
		itemsProvider: ((self evaluateAndWaitReturnProxy: aString) 
			asGtProxyObject proxyPerform: #asGPhlowItemsIterator)
]

{ #category : #'actions - evaluate' }
GtGemStoneSession >> evaluateAsRemoteStreamBlock: aBlock withArguments: anArray [
	^ GtRemoteInspectorListingBufferedStream itemsProvider: (self
			evaluateBlockAndWait: [ :targetBlock :targetArguments |
				(targetBlock valueWithArguments: targetArguments) asGPhlowItemsIterator  ]
			withArguments: { aBlock .anArray  })
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateAsync: remoteScript for: anObject bindings: remoteBindings [

	^ (self 
		createScriptEvaluationFor: remoteScript
		receiver: anObject
		bindings: remoteBindings
		autoCommit: autoCommit)
			beAsyncExecution;
			evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock [

	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: autoCommit)
			returnLegacy;
			evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock autoCommit: aBoolean [
	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: aBoolean)
			returnLegacy;
			evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock serializationStrategy: aSymbol [
	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: autoCommit)
			serialisationStrategy: aSymbol;
			evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock serializationStrategy: aSymbol autoCommit: aBoolean [
	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: aBoolean)
			serialisationStrategy: aSymbol;
			evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock withArguments: anArray [
	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray 
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock withArguments: anArray autoCommit: aBoolean [
	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray 
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock withArguments: anArray serializationStrategy: aSymbol [
	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlock: aCleanBlock withArguments: anArray serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock [

	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: autoCommit)
			returnLegacy;
			evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock autoCommit: aBoolean [

	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: aBoolean)
			returnLegacy;
			evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock serializationStrategy: aSymbol [

	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: autoCommit)
			serialisationStrategy: aSymbol;
			evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createBlockEvaluationFor: aCleanBlock 
		autoCommit: aBoolean)
			serialisationStrategy: aSymbol;
			evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock withArguments: anArray [
	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray 
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock withArguments: anArray autoCommit: aBoolean [

	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray 
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock withArguments: anArray serializationStrategy: aSymbol [

	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray
		serializationStrategy: aSymbol
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWait: aCleanBlock withArguments: anArray serializationStrategy: aSymbol autoCommit: aBoolean [

	^ (self 
		createBlockEvaluationFor: aCleanBlock
		withArguments: anArray
		serializationStrategy: aSymbol
		autoCommit: aBoolean) evaluateAndWait
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWaitReturnPrimitive: aCleanBlock [
	| cmd |

	cmd := self createEvaluationStringFromCleanBlock: aCleanBlock.
	^ (self 
		createScriptEvaluationReturnPrimitiveFor:  cmd
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWaitReturnPrimitive: aCleanBlock autoCommit: aBoolean [
	| cmd |

	cmd := self createEvaluationStringFromCleanBlock: aCleanBlock.
	^ (self 
		createScriptEvaluationReturnPrimitiveFor:  cmd
		autoCommit: aBoolean) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWaitReturnProxy: aCleanBlock [
	| cmd |

	cmd := self createEvaluationStringFromCleanBlock: aCleanBlock.
	^ (self 
		createScriptEvaluationReturnProxyFor:  cmd
		autoCommit: autoCommit) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWaitReturnProxy: aCleanBlock autoCommit: aBoolean [
	| cmd |

	cmd := self createEvaluationStringFromCleanBlock: aCleanBlock.
	^ (self 
		createScriptEvaluationReturnProxyFor:  cmd
		autoCommit: aBoolean) evaluateAndWait.
]

{ #category : #'actions - evaluate block' }
GtGemStoneSession >> evaluateBlockAndWaitReturnProxy: aCleanBlock withArguments: anArray [

	^ self versionedEvaluator evaluateBlockAndWaitReturnProxy: aCleanBlock withArguments: anArray
]

{ #category : #private }
GtGemStoneSession >> evaluateGemDetails [

	^ self
		evaluateBlockAndWaitReturnPrimitive: self gemDetailsBlock
		autoCommit: false

]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateProxyInspector: remoteScript [

	^ (self scriptEvaluation
		script: remoteScript;
		returnProxyInspector;
		autoCommit: autoCommit;
		yourself) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateProxyInspector: remoteScript for: anObject bindings: remoteBindings [

	^ (self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		returnProxyInspector;
		autoCommit: autoCommit;
		yourself) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateProxyInspectorRawData: remoteScript [

	^ (self scriptEvaluation
		script: remoteScript;
		returnProxyInspectorRawData;
		autoCommit: autoCommit;
		yourself) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateProxyInspectorRawData: remoteScript for: anObject bindings: remoteBindings [

	^ (self scriptEvaluation
		script: remoteScript;
		receiver: anObject;
		bindings: remoteBindings;
		returnProxyInspectorRawData;
		autoCommit: autoCommit;
		yourself) evaluateAndWait
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateReturnProxy: remoteScript [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateReturnProxy: remoteScript autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		autoCommit: aBoolean) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateReturnProxy: remoteScript for: anObject bindings: remoteBindings [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		for: anObject
		bindings: remoteBindings
		autoCommit: autoCommit) evaluate
]

{ #category : #'actions - evaluate script' }
GtGemStoneSession >> evaluateReturnProxy: remoteScript for: anObject bindings: remoteBindings autoCommit: aBoolean [

	^ (self 
		createScriptEvaluationReturnProxyFor:  remoteScript
		for: anObject
		bindings: remoteBindings
		autoCommit: aBoolean) evaluate
]

{ #category : #accessing }
GtGemStoneSession >> evaluator [

	^ evaluator
]

{ #category : #actions }
GtGemStoneSession >> executeAboutToAbortHandlers [
	1 to: lifecycleHandlers size do:
		[:i |
		((lifecycleHandlers at: i) aboutToAbortSession: self)
			ifFalse: [^false]].
	^true
]

{ #category : #actions }
GtGemStoneSession >> executeAboutToCommitHandlers [
	1 to: lifecycleHandlers size do:
		[:i |
		((lifecycleHandlers at: i) aboutToCommitSession: self)
			ifFalse: [^false]].
	^true
]

{ #category : #'ui - utils' }
GtGemStoneSession >> formatBasedOnStatusText: aText [
	| ropedText |
	ropedText := aText asRopedText.
	"self isDefaultSession ifTrue: [ropedText bold]."
	self isRunning ifFalse: [ropedText foreground: Color gray].
	^ ropedText
]

{ #category : #accessing }
GtGemStoneSession >> gemDetails [

	^ connectionRecord gemDetails

]

{ #category : #private }
GtGemStoneSession >> gemDetailsBlock [

	^ [ | values failures try |
		values := Dictionary new.
		failures := Dictionary new.
		try := [ :aKey :aBlock |
			[ values at: aKey put: aBlock value ]
				on: Error
				do: [ :anError | failures at: aKey put: (anError messageText ifNil: [ anError class name ]) asString ] ].
		try value: 'gemStoneSessionId' value: [ System session ].
		try value: 'gemProcessId' value: [ (System descriptionOfSession: System session) at: 2 ].
		try value: 'gemHost' value: [ System hostname ].
		try value: 'gemLogFileName' value: [ System gemLogFileName ].
		try value: 'stoneName' value: [ System stoneName ].
		try value: 'gemStoneVersion' value: [ System gemVersionAt: #gsVersion ].
		try value: 'gt4gemstoneVersion' value: [ GtGsRelease versionString ].
		values at: 'failures' put: failures.
		values ]

]

{ #category : #private }
GtGemStoneSession >> gemLogBlock [

	^ [ :aFileName :aTailSize | | gsFile values file size |
		gsFile := System myUserProfile objectNamed: #GsFile.
		values := Dictionary new.
		values at: 'readOnHost' put: System hostname.
		values at: 'exists' put: (gsFile existsOnServer: aFileName).
		(values at: 'exists') ifTrue: [
			file := gsFile openReadOnServer: aFileName.
			[ size := file fileSize.
			values at: 'size' put: size.
			file position: ((size - aTailSize) max: 0).
			values at: 'contents' put: (file next: (size min: aTailSize)) ]
				ensure: [ file close ] ].
		values ]

]

{ #category : #'accessing - remote properties' }
GtGemStoneSession >> gemLogFileReference [
	"Answer a file reference to the server's log file.
	This is only useful if the client and server are on the same machine, i.e. for development."
	<return: #FileReference>

	^ (self scriptEvaluation
		script: 'System gemLogFileName';
		returnPrimitiveOnly) evaluateAndWait asFileReference
]

{ #category : #private }
GtGemStoneSession >> gemLogValuesFor: aFileName keepingLast: aNumber [

	^ self
		evaluateBlockAndWait: self gemLogBlock
		withArguments: (Array with: aFileName with: aNumber)
		serializationStrategy: #GtRsrPrimitiveOnlySerializationStrategy
		autoCommit: false

]

{ #category : #accessing }
GtGemStoneSession >> gemstoneVersionString [
	"Answer the gemstone version string for this session"
	<return: #String>

	^ self gemDetails gemStoneVersion ifNil: [
		self
			evaluateBlockAndWaitReturnPrimitive: [ System gemVersionAt: 'gsVersion' ]
			autoCommit: false ]

]

{ #category : #accessing }
GtGemStoneSession >> gt4GemStoneUpToVersion: aVersion currentVersion: aCurrentVersion do: upToBlock after: afterBlock [
	"Evaluate upToBlock if aVersion <= aCurrentVersion, otherwise afterBlock.
	aVersion and currentVersion are semantic versions or version numbers with 
	an optional leading $v.
	This is used to help with migration where a GemStone installation may not 
	be synchronised with all local changes."
	| currentVersion version |

	currentVersion := aCurrentVersion isString 
		ifTrue: [ GtRlSemanticVersionNumber readFromString: aCurrentVersion ]
		ifFalse: [ aCurrentVersion ].
	version := aVersion isString 
		ifTrue: [ GtRlSemanticVersionNumber readFromString: aVersion ]
		ifFalse: [ aVersion ].
		
	currentVersion isZero ifTrue: [ 
		"If a version is not set we consider that the build id loaded from sources
		and is the lates version"
		^ afterBlock value ].
		
	^ (currentVersion <= version)
		ifTrue: [ upToBlock value ]
		ifFalse: [ afterBlock value ].
]

{ #category : #accessing }
GtGemStoneSession >> gt4GemStoneUpToVersion: aVersion do: upToBlock [

	^ self
		gt4GemStoneUpToVersion: aVersion 
		currentVersion: self gt4gemstoneVersion
		do: upToBlock 
		after: [].
]

{ #category : #accessing }
GtGemStoneSession >> gt4GemStoneUpToVersion: aVersion do: upToBlock after: afterBlock [

	^ self
		gt4GemStoneUpToVersion: aVersion 
		currentVersion: self gt4gemstoneVersion
		do: upToBlock 
		after: afterBlock.
]

{ #category : #accessing }
GtGemStoneSession >> gt4gemstoneVersion [
	"Answer the gt4gemstone libary version installed on the server"
	<return: #GtGemStoneSemanticVersionNumber>

	^ gt4gemstoneVersion ifNil: [
		| versionString |
		versionString := self
			evaluateBlockAndWaitReturnPrimitive: [
				GtGsRelease versionString ]
			autoCommit: false.
		self useGt4gemstoneVersionString: versionString.
		gt4gemstoneVersion ]

]

{ #category : #ui }
GtGemStoneSession >> gtAbortActionFor: anAction [
	<gtAction>
	self isRunning ifFalse: [^anAction noAction].
	^(anAction button)
		priority: 7;
		tooltip: 'GemStone Abort Transaction';
		label: 'Abort';
		icon: BrGlamorousVectorIcons cancel;
		action: [:button |
			self abortTransaction.
			button addChangingColorAnimationFor: BrGlamorousColors successBackgroundColor ]
]

{ #category : #ui }
GtGemStoneSession >> gtAutoCommitFor: aView [
	<gtView>

	(connector isNil or:
		[ connector isAutoCommitAllowed not ]) 
			ifTrue: [ ^ aView empty ].

	^ aView explicit
		title: 'Auto-commit';
		priority: 40;
		stencil: [ GtGemStoneSessionAutoCommitWidget new session: self ];
		actionUpdateButton.
]

{ #category : #ui }
GtGemStoneSession >> gtCodeSyncFor: aView [
	<gtView>

	(registry isNil or: 
		[ registry codeSync isNil or:
		[ connector isNil or:
		[ connector isCodeSyncAllowed not ] ] ]) 
			ifTrue: [ ^ aView empty ].

	^ aView explicit
		title: 'Code Sync.';
		priority: 30;
		stencil: [ GtGemStoneSessionCodeSyncWidget new session: self ];
		actionUpdateButton.
]

{ #category : #ui }
GtGemStoneSession >> gtCommitActionFor: anAction [
	<gtAction>
	self isRunning ifFalse: [^anAction noAction].
	^(anAction button)
		priority: 6;
		tooltip: 'GemStone Commit Transaction';
		label: 'Commit';
		icon: BrGlamorousVectorIcons accept;
		action: [:button |
			self commitTransactionWithErrorChecking.
			button addChangingColorAnimationFor: BrGlamorousColors successBackgroundColor   ]
]

{ #category : #ui }
GtGemStoneSession >> gtConnectActionFor: anAction [
	<gtAction>
	^(anAction button)
		priority: 4;
		tooltip: 'GemStone Connect Session';
		icon: BrGlamorousVectorIcons up;
		action: 
				[:button |
				self connect.
				button phlow spawnObject: self]
]

{ #category : #ui }
GtGemStoneSession >> gtConnectionHistoryFor: aView [
	<gtView>

	^ aView columnedList
		title: 'Connection history';
		priority: 26;
		items: [ self connectionRecords ];
		column: 'Connected at' text: [ :each | each connectionTime ];
		column: 'State' text: [ :each | each stateDescription ];
		column: 'Aborts' text: [ :each | each statistics aborts count ] width: 60;
		column: 'Last poll' text: [ :each | each keepAlive lastPollDescription ];
		actionUpdateButton

]

{ #category : #ui }
GtGemStoneSession >> gtConnectorFor: aView [
	<gtView>
	
	connector ifNil: [ ^ aView empty ].
	^ aView forward
		title: 'Connector';
		priority: 20;
		object: [ connector ];
		view: #gtLiveFor:;
		actionUpdateButton
]

{ #category : #ui }
GtGemStoneSession >> gtDisconnectActionFor: anAction [
	<gtAction>
	self isRunning ifFalse: [^anAction noAction].
	^(anAction button)
		priority: 3;
		tooltip: 'GemStone Disconnect Session';
		icon: BrGlamorousVectorIcons down;
		action: 
				[:button |
				self close.
				button phlow spawnObject: self]
]

{ #category : #ui }
GtGemStoneSession >> gtKeepAliveFor: aView [
	<gtView>
	| view |

	self hasKeepAlive ifFalse: [ ^ aView empty ].
	view := aView forward
		title: 'Keep alive';
		priority: 25;
		object: [ self keepAlive ];
		view: #gtKeepAliveFor:;
		actionButtonIcon: BrGlamorousVectorIcons inspect
			tooltip: 'Inspect keep alive'
			action: [ :aButton |
				aButton phlow spawnObject: self keepAlive ].
	self keepAlive canPostponeAutoLogout ifTrue: [
		view
			actionButtonIcon: BrGlamorousVectorIcons pause
			label: self keepAlive postponeLogoutLabel
			tooltip: 'Postpone the pending auto-logout'
			action: [ :aButton | registry postponeAutoLogoutOf: self ] ].
	self keepAlive isLogoutPending ifTrue: [
		view
			actionButtonIcon: BrGlamorousVectorIcons cancel
			label: 'Log out now'
			tooltip: 'Log the session out now instead of at the next poll'
			action: [ :aButton |
				registry keepAlive ifNotNil: [ :aKeepAlive |
					aKeepAlive logoutSessionNow: self ] ] ].
	^ view

]

{ #category : #ui }
GtGemStoneSession >> gtLiveFor: aView [
	<gtView>

	^ aView columnedList
		title: 'Status';
		priority: 10;
		items: [ self statusAttributes , self gemDetails detailAttributes ];
		column: 'Attribute' text: [ :item | item key ];
		column: 'Value' 
			text: [ :item | | value |
				value := item value.
				value isBoolean ifTrue:
					[ value
						ifTrue: [ (Character value: 16r2713) asString ]
						ifFalse: [ '-' ] ]
				ifFalse:
					[ value ] ];
		actionUpdateButton
]

{ #category : #ui }
GtGemStoneSession >> gtLogFor: aView [
	"Display the contents of stdout of the receiver if the log file is available locally"
	<gtView>

	(self isRunning and: [ self gemDetails hasGemLog ]) ifFalse: [ ^ aView empty ].
	^ aView forward
		title: 'Gem Log';
		priority: 20;
		object: [ self currentGemLog ];
		view: #gtLogFor:;
		actionButtonIcon: BrGlamorousVectorIcons inspect
			tooltip: 'Inspect the gem log'
			action: [ :aButton | aButton phlow spawnObject: aButton phlow forwardViewObjectFromViewAction ];
		actionUpdateButton

]

{ #category : #ui }
GtGemStoneSession >> gtModifiedObjectsFor: aView [
	<gtView>

	self isRunning ifFalse: [ ^ aView empty ].
	
	^ aView remoteForward
		title: 'Modified';
		priority: 20;
		object: [ self writtenObjects ];
		view: #gtItemsFor:;
		actionUpdateButton
]

{ #category : #ui }
GtGemStoneSession >> gtNrsStringFor: aView [
	<gtView>

	sessionNrsString ifNil: [ ^ aView empty ].
	^ aView text
		title: 'NRS String';
		priority: 30;
		text: [ sessionNrsString ]
]

{ #category : #ui }
GtGemStoneSession >> gtPlaygroundFor: aView [
	<gtView>

	^ aView textEditor
		title: 'Playground' translated;
		priority: 100;
		text: [ '' ];
		styler: StParser gtStyler;
		actionButtonIcon: BrGlamorousVectorIcons playinspect  
			action: [ :aButton |
				| statements result |
				statements := aButton phlow textViewContent asString.
				result := [ self connect evaluateAndWait: statements ]
					on: Error
					do: [ :ex | ex freeze ].
				aButton phlow spawnObject: result ].

]

{ #category : #ui }
GtGemStoneSession >> gtRemoveActionFor: anAction [
	<gtAction>
	registry ifNil: [^anAction noAction].
	^(anAction button)
		priority: 5;
		tooltip: 'Remove Session from registry';
		icon: BrGlamorousVectorIcons bin;
		action: 
				[:button |
				self removeSelf.
				button phlow spawnObject: 'Deleted Session Definition']
]

{ #category : #ui }
GtGemStoneSession >> gtUserProfileFor: aView [
	<gtView>

	self isRunning ifFalse: [ ^ aView empty ].
	^ aView columnedList
		  title: 'User Profile';
		  priority: 50;
		  items: [ self myUserProfile associations
		  	sorted: #key ascending ];
		  column: #Attribute text: [ :item | item key ];
		  column: #Value text: [ :item | item value ];
		  send: [ :item | item value ];
		  actionUpdateButton
]

{ #category : #ui }
GtGemStoneSession >> gtViewFeaturesFor: aView [
	<gtView>

	self isRunning ifFalse: [ ^ aView empty ].
	self currentFeatures hasGemStoneFeaturesV1 ifFalse: [ ^ aView empty ].
	
	^ aView forward
		title: 'Features';
		priority: 22;
		object: [ self currentFeatures ];
		view: #gtViewFeaturesFor:;
		actionButtonIcon: BrGlamorousVectorIcons inspect 
			tooltip: 'Inspect current features'
			action: [ :aButton  |
				aButton phlow 
					spawnObject: self currentFeatures ]
]

{ #category : #ui }
GtGemStoneSession >> gtViewTranscriptFor: aView [
	<gtView>

	self isRunning ifFalse: [ ^ aView empty ].
	
	^ aView forward
		title: 'Transcript';
		priority: 21;
		object: [ self remoteTranscript ];
		view: #gtViewTranscriptFor:;
		actionUpdateButton;
		actionButtonIcon: BrGlamorousVectorIcons inspect 
			tooltip: 'Inspect transcript wrapper'
			action: [ :aButton  |
				aButton phlow 
					spawnObject: aButton phlow forwardViewObjectFromViewAction  ];
		actionButtonLabel: 'Toggle' 
			tooltip: 'Toggle the enable/disable status of the remote transcript'
			action: [ :aButton :aTab |
				aButton phlow forwardViewObjectFromViewAction toggleRemoteTranscript.
				aButton phlow fireViewUpdateWish ];
		actionButtonIcon: BrGlamorousVectorIcons bin 
			 tooltip: 'Clear the transcript content'
			 action: [:aButton :aTab |
			 	aButton phlow forwardViewObjectFromViewAction clearRemoteTranscript.
			 	aButton phlow fireViewUpdateWish ]
]

{ #category : #testing }
GtGemStoneSession >> hasFeatureNamed: aSymbol [
	"Answer a boolean indicating whether the server has the named feature"

	^ self currentFeatures updateFeatures remoteFeatures
		detect: [ :aFeature | aFeature featureId = aSymbol ]
		ifFound: [ :feature | true  ]
		ifNone: [ false ].
]

{ #category : #testing }
GtGemStoneSession >> hasKeepAlive [

	^ connectionRecord hasKeepAlive

]

{ #category : #testing }
GtGemStoneSession >> hasRegisteredAsyncExecution [
	^ activeAsyncExecutions notEmpty
]

{ #category : #testing }
GtGemStoneSession >> hasRunningAsyncExecution [
	^ self hasRegisteredAsyncExecution and: [
		activeAsyncExecutions anySatisfy: [ :anAsycExecution |
			anAsycExecution isComputationSuspended not ] ]
]

{ #category : #accessing }
GtGemStoneSession >> iconName [
	^ connector iconName
]

{ #category : #initialization }
GtGemStoneSession >> initialize [

	super initialize.

	mutex := Mutex new.
	autoCommit := false.
	activeAsyncExecutions := OrderedCollection new.
	lifecycleHandlers := OrderedCollection new.
	self initializeConnectionRecords.
	logEmitter := GtGemStoneSessionSignalsEmitter new
		disableEmitting;
		yourself.

]

{ #category : #initialization }
GtGemStoneSession >> initializeConnectionRecords [

	connectionRecord := GtGemStoneSessionNoConnectionRecord new.
	endedConnectionRecords := OrderedCollection new

]

{ #category : #testing }
GtGemStoneSession >> isAutoMode [ 

	^ self transactionMode = #autoBegin
]

{ #category : #testing }
GtGemStoneSession >> isBookmarked [
	^ isBookmarked ifNil: [ false ]
]

{ #category : #testing }
GtGemStoneSession >> isBusy [

	^ connection isBusy
]

{ #category : #testing }
GtGemStoneSession >> isDefaultSession [

	^ registry isNotNil and:
		[ registry hasDefaultSession and:
		[ registry defaultSession asGemStoneSession == self ] ]
]

{ #category : #testing }
GtGemStoneSession >> isExplicitSessionIdentifier [

	^ false
]

{ #category : #testing }
GtGemStoneSession >> isLogoutPending [

	^ connectionRecord isLogoutPending

]

{ #category : #testing }
GtGemStoneSession >> isRunning [ 

	connection ifNil: [ ^ false ].
	^ connection isOpen
]

{ #category : #testing }
GtGemStoneSession >> isSessionIdentifier [

	^ false
]

{ #category : #accessing }
GtGemStoneSession >> keepAlive [

	^ connectionRecord keepAlive

]

{ #category : #ui }
GtGemStoneSession >> localStatusAttributes [
	| isRunning attributes |
	isRunning := self isRunning.
	attributes := OrderedCollection new.
	attributes
		add: 'Name' -> self name;
		add: 'Connected' -> isRunning;
		add: 'Disconnection' -> self disconnectionReason description;
		add: 'Previous disconnection' -> self previousDisconnectionReason description;
		add: 'Changed' -> self needsCommit;
		add: 'Default' -> self isDefaultSession.
	(self hasKeepAlive and: [ self keepAlive isDirty ])
		ifTrue: [ attributes add: 'Keep Alive' -> 'dirty' ].

	attributes
		add: (connector isCodeSyncAllowed
			ifTrue: [ 'Code Sync enabled' -> self codeSyncEnabled ]
			ifFalse: [ 'Code Sync Allowed' -> false ]);
		add: 'Auto-commit' -> self autoCommitEnabled;
		add: 'Keep Alive' -> (self hasKeepAlive
			ifTrue: [ self keepAlive maxKeepAlive ]
			ifFalse: [ '-' ]).
	^ attributes

]

{ #category : #accessing }
GtGemStoneSession >> logEmitter [
	^ logEmitter
]

{ #category : #accessing }
GtGemStoneSession >> maxEndedConnectionRecords [

	^ 10

]

{ #category : #'accessing - remote properties' }
GtGemStoneSession >> myUserProfile [
	"Answer a dictionary containing a subset of the UserProfile of the receiver"

	^ self evaluateBlockAndWaitReturnPrimitive: [
		| userProfile |
		userProfile := System myUserProfile.
		Dictionary new
			at: #userId put: userProfile userId;
			at: #groups put: userProfile groupNames asArray;
			at: #lastLoginTime put: userProfile lastLoginTime printString;
			at: #authenticationScheme put: userProfile authenticationScheme;
			at: #kerberosPrincipal put: userProfile kerberosPrincipal printString;
			at: #maxConcurrentLogins put: userProfile activeUserIdLimit;
			at: #hasSystemLogAccess put: userProfile hasSystemLogAccess;
			yourself]
		autoCommit: false
]

{ #category : #accessing }
GtGemStoneSession >> name [
	"Answer the receiver's name"

	^ connector name, ':', sessionId asString
]

{ #category : #testing }
GtGemStoneSession >> needsCommit [

	^ self isRunning
		ifTrue: [ (self scriptEvaluation
			autoCommit: false;
			script: 'System needsCommit';
			returnPrimitiveOnly) evaluateAndWait ]
		ifFalse: [ false ]
]

{ #category : #actions }
GtGemStoneSession >> needsCommitAbortingIfClean [

	^ (self scriptEvaluation
		script: '| needsCommit |
			needsCommit := System needsCommit.
			needsCommit ifFalse: [ System abortTransaction ].
			needsCommit';
		autoCommit: false;
		returnPrimitiveOnly) evaluateAndWait

]

{ #category : #private }
GtGemStoneSession >> onConnectionClosed: anAnnouncement [
	"The record is taken here, before forking: when the forked process runs,
	the session may already be connected again with a new connection and record."
	| closedRecord |

	anAnnouncement connection == connection ifFalse: [ ^ self ].
	closedRecord := connectionRecord.
	[ self recordConnectionLostOf: closedRecord ]
		forkAt: Processor userBackgroundPriority
		named: 'GemStone session connection lost'

]

{ #category : #private }
GtGemStoneSession >> onConnectorChanged: aGtGemStoneConnnectorAnnouncement [
	"Some of the details in the receiver's connector have been changed, restart the connection if required."

	self isRunning ifTrue:
		[ self close.
		aGtGemStoneConnnectorAnnouncement operation ~= #removed ifTrue:
			[ self connect. ] ]
]

{ #category : #accessing }
GtGemStoneSession >> performEvaluation [
	
	^ GtRsrPerformEvaluation new
		gtSession: self
]

{ #category : #accessing }
GtGemStoneSession >> previousDisconnectionReason [

	^ (endedConnectionRecords
		detect: [ :each | each disconnectionReason isKnown ]
		ifNone: [ GtGemStoneSessionNoConnectionRecord new ]) disconnectionReason

]

{ #category : #printing }
GtGemStoneSession >> printOn: aStream [

	super printOn: aStream.
	aStream 
		nextPut: $(;
		<< self name;
		<< ', ';
		<< (self isRunning ifTrue: [ 'running' ] ifFalse: [ 'closed' ]);
		nextPut: $).
]

{ #category : #actions }
GtGemStoneSession >> reconnect [

	self close.
	self connect.
]

{ #category : #private }
GtGemStoneSession >> recordConnectionLostOf: aConnectionRecord [

	aConnectionRecord canRecordConnectionLoss ifFalse: [ ^ self ].
	aConnectionRecord recordDisconnectionReason:
		(GtGemStoneUnexpectedDisconnectionReason time: self currentTime).
	self announceDisconnectionOf: aConnectionRecord.
	registry ifNotNil: [ :aRegistry |
		aRegistry notifier showConnectionLost: aConnectionRecord of: self ]

]

{ #category : #private }
GtGemStoneSession >> recordDisconnectionReason: aDisconnectionReason [

	connectionRecord recordDisconnectionReason: aDisconnectionReason

]

{ #category : #accessing }
GtGemStoneSession >> registry [

	^ registry
]

{ #category : #accessing }
GtGemStoneSession >> registry: aGtGemStoneSessionRegistry [
	registry := aGtGemStoneSessionRegistry.
	registry codeSync ifNotNil: [ :registryCodeSyn |
		self codeSync enabled: (registryCodeSyn sessionStrategy syncSession: self registry: registry) ].
]

{ #category : #ui }
GtGemStoneSession >> remoteStatusAttributes [
	| attributes gsAttributes |
	attributes := OrderedCollection new.
	gsAttributes := (self 
		evaluateBlockAndWaitReturnPrimitive: [
			| currentAttributes |
			currentAttributes := Dictionary new
			at: 'Size' 
				put: SystemRepository fileSize 
					- SystemRepository freeSpace;
			at: 'gt4gemstoneVersion' put: GtGsRelease versionString;
			at: 'CacheName' 
				put: (System getSharedCacheAttributes at: #cacheName);
			at: 'fpExceptions' 
				put: (
					(System myUserProfile 
						objectNamed: #FloatingPointError) enabledExceptions);
			at: 'Time' put: DateAndTime now;
			yourself.
			
			(System myUserProfile objectNamed: #GtGemStoneTranscriptHandler)
				ifNotNil: [ :aClass |
					currentAttributes
						at: 'gt4gemstonetranscriptclass' 
						put: aClass transcriptClassName. 
					currentAttributes
						at: 'gt4gemstonetranscriptstatus' 
						put: aClass currentTranscript statusDescription ].
			currentAttributes ] 
		autoCommit: false).

	attributes
		add: 'Size' -> (gsAttributes at: 'Size') humanReadableSISizeString;
		add: 'Cache name' -> (gsAttributes at: 'CacheName');
		add: 'Floating point exceptions' -> (gsAttributes at: 'fpExceptions') storeString;
		add: 'Time difference' -> (DateAndTime now - (gsAttributes at: 'Time'));
		add: 'Connection time' -> self connectionTime;
		add: 'gt4gemstone version' -> (gsAttributes at: 'gt4gemstoneVersion');
		add: 'Transcript class' -> (gsAttributes 
			at: 'gt4gemstonetranscriptclass' ifAbsent: ['-']);
		add: 'Transcript status' -> (gsAttributes 
			at: 'gt4gemstonetranscriptstatus' ifAbsent: ['-']).
	^ attributes
]

{ #category : #accessing }
GtGemStoneSession >> remoteTranscript [
	^ GtGemStoneRemoteTranscript forGemStoneSession: self
]

{ #category : #'adding/removing' }
GtGemStoneSession >> removeAsyncExecutionForPromise: anAsyncPromise [
	activeAsyncExecutions 
		detect: [ :anAsyncExecution |
			anAsyncExecution asyncPromise = anAsyncPromise ] 
		ifFound: [ :anAsyncExecution |
			activeAsyncExecutions 
				remove: anAsyncExecution 
				ifAbsent: [ ]]
]

{ #category : #removing }
GtGemStoneSession >> removeSelf [ 
	"Remove the receiver from the registry and delete the session definition"

	self abortTransaction.
	registry removeSession: self.
]

{ #category : #private }
GtGemStoneSession >> resetRunningExecutions [
	"Drops memory of any running executions"
	
	activeAsyncExecutions removeAll.
]

{ #category : #'as yet unclassified' }
GtGemStoneSession >> resetSessionData [
	self assert: self isRunning not.

	self resetSessionVersionData.
	self unsubscribeFromConnection.
	self archiveConnectionRecord.

	sessionParameters := nil.
	sessionNrsString := nil.
	transactionMode := nil

]

{ #category : #'as yet unclassified' }
GtGemStoneSession >> resetSessionVersionData [
	gt4gemstoneVersion := nil.

]

{ #category : #private }
GtGemStoneSession >> retrieveGemDetails [

	[ | values |
	values := self evaluateGemDetails.
	self useGemDetails: (GtGemStoneGemDetails fromDictionary: values).
	(values includesKey: 'gt4gemstoneVersion') ifTrue: [
		self useGt4gemstoneVersionString: (values at: 'gt4gemstoneVersion') ] ]
		on: Error
		do: [ :anError |
			self useGemDetails: (GtGemStoneNoGemDetails reason: anError description) ]

]

{ #category : #private }
GtGemStoneSession >> runPostConnectActions [
	"Run any post-connect actions.
	These are methods with pragma #gsPostConnectAction"

	^ self class allMethods 
		select: [ :method | method hasPragmaNamed: #gsPostConnectAction ]
		thenCollect: [ :method |
			self perform: method selector.
			method selector ].
]

{ #category : #accessing }
GtGemStoneSession >> scriptEvaluation [
	"Answer a GtRsrScriptEvaluation with:
	- the session set to self,
	- receiver is nil
	- and autoCommit disabled"

	^ GtRsrScriptEvaluation new
		gtSession: self
]

{ #category : #'accessing - remote properties' }
GtGemStoneSession >> serverTime [
	"Answer the time on the server"

	^ (self scriptEvaluation
		script: 'DateAndTime now';
		returnPrimitiveOnly) evaluateAndWait
]

{ #category : #accessing }
GtGemStoneSession >> sessionCacheName [

	^ self
		evaluateBlockAndWaitReturnPrimitive: [
			(System cacheStatisticsAt: (System cacheSlotForSessionId: System session)) first ]
		autoCommit: false

]

{ #category : #accessing }
GtGemStoneSession >> sessionId [
	<return: #String>

	^ sessionId
]

{ #category : #accessing }
GtGemStoneSession >> sessionId: aString [

	sessionId := aString
]

{ #category : #accessing }
GtGemStoneSession >> sessionNrsString [
	^sessionNrsString
]

{ #category : #accessing }
GtGemStoneSession >> sessionParameters [
	^ sessionParameters
]

{ #category : #configure }
GtGemStoneSession >> setAutoCommit [
	"Set the auto-commit flag.
	If the connector disallows auto-commit, raise an error"

	connector isAutoCommitAllowed ifFalse:
		[ self error: 'Auto-commit not allowed' ].
	autoCommit := true.
]

{ #category : #private }
GtGemStoneSession >> startConnectionRecord [

	connectionRecord := GtGemStoneSessionConnectionRecord session: self

]

{ #category : #ui }
GtGemStoneSession >> statusAttributes [
	| attributes |

	attributes := self localStatusAttributes.
	self isRunning ifFalse: [ ^ attributes ].
	attributes addAll: self remoteStatusAttributes.
	^ attributes
]

{ #category : #accessing }
GtGemStoneSession >> statusDescription [
	"Answer a short description of the receiver's state"
	| words |

	self isRunning ifFalse: [ ^ self disconnectionReason statusDescription ].

	words := OrderedCollection new: 5.
	(self codeSyncEnabled or: [ autoCommit ]) ifFalse:
		[ words add: 'Connected' ]
	ifTrue:
		[ self codeSyncEnabled ifTrue: [ words add: 'CodeSync' ].
		autoCommit ifTrue: [ words add: 'AutoCommit' ] ].
	self needsCommit ifTrue: [ words add: 'changed' ].

	^ String streamContents: [ :stream |
		words
			do: [ :word | stream << word ]
			separatedBy: [ stream << ', ' ] ]

]

{ #category : #accessing }
GtGemStoneSession >> stoneName [

	^ connector stone
]

{ #category : #actions }
GtGemStoneSession >> stop [
	"Synonym for #close"

	^ self close
]

{ #category : #private }
GtGemStoneSession >> subscribeToConnection [

	connection announcer
		when: RsrConnectionClosed
		send: #onConnectionClosed:
		to: self

]

{ #category : #'code sync' }
GtGemStoneSession >> syncChange: change in: aGtGemStoneCodeSync [
	| behavior |

	behavior := change behaviorAffected.
	behavior ifNil: [ ^ self ].
	(codeSync classStrategy syncClass: behavior session: self) ifFalse: 
		[ ^ false ].

	self isRunning ifFalse: [ self connect ].
	change gtGemStoneCodeSyncIn: aGtGemStoneCodeSync session: self
]

{ #category : #accessing }
GtGemStoneSession >> timeDelta [
	"Answer the difference in time between GT and GS."

	^ DateAndTime now - self serverTime
]

{ #category : #configure }
GtGemStoneSession >> toggleAutoCommit [

	autoCommit := autoCommit not
]

{ #category : #configure }
GtGemStoneSession >> toggleCodeSync [

	self codeSync enabled: self codeSync enabled not
]

{ #category : #configure }
GtGemStoneSession >> toggleCodeSyncAndAutoCommit [
	| toggledState |

	toggledState := codeSync enabled not.
	codeSync enabled: toggledState.
	autoCommit := toggledState.
]

{ #category : #actions }
GtGemStoneSession >> transactionConflicts [
	^ (self scriptEvaluation
		script: 'System transactionConflicts';
		returnProxy) evaluateAndWait
]

{ #category : #actions }
GtGemStoneSession >> transactionConflictsData [
	^ (self 
		createBlockEvaluationFor: [ 
			| currentConflicts |
			currentConflicts := System transactionConflicts.
			Dictionary new 
				at: 'commitResult' put: (currentConflicts 
					at: #commitResult ifAbsent: [ 'unknown' ]);
				at: 'transactionConflicts'
					put: (currentConflicts asGtRsrProxyObjectForConnection: nil);
				yourself  ] 
		autoCommit: false) 
			returnLegacy;
			evaluateAndWait 
]

{ #category : #actions }
GtGemStoneSession >> transactionConflictsReport [
	"This is an experimental method for returning an object with all needed data"
	^ (self 
		createBlockEvaluationFor: [ 
			GtGemStoneSessionTransactionConflictsReport forCurrentConflicts ] 
		autoCommit: false) 
			serialisationStrategy: #GtRsrLocalObjectSerializationStrategy;
			evaluateAndWait 
]

{ #category : #accessing }
GtGemStoneSession >> transactionMode [

	^ transactionMode ifNil: [ 
		(self scriptEvaluation
			autoCommit: false;
			script: 'System transactionMode';
			returnPrimitiveOnly) evaluateAndWait ]
]

{ #category : #accessing }
GtGemStoneSession >> transactionMode: aSymbol [
	"Caches the mode reported by the gem until the next reconnect: a mode changed
	afterwards directly in the gem, for example by a snippet, is not seen by #isAutoMode."

	transactionMode := (self scriptEvaluation
		script: 'System transactionMode: #' , aSymbol , '. System transactionMode';
		autoCommit: false;
		returnPrimitiveOnly) evaluateAndWait

]

{ #category : #actions }
GtGemStoneSession >> unbookmark [
	isBookmarked := false
]

{ #category : #private }
GtGemStoneSession >> unsubscribeFromConnection [

	connection ifNotNil: [ connection announcer unsubscribe: self ]

]

{ #category : #private }
GtGemStoneSession >> useGemDetails: aGemDetails [

	connectionRecord gemDetails: aGemDetails

]

{ #category : #private }
GtGemStoneSession >> useGt4gemstoneVersionString: versionString [

	gt4gemstoneVersion := versionString
		ifNil: [ GtGemStoneSemanticVersionNumber zero ]
		ifNotNil: [
			(versionString matchesRegex: GtGemStoneSemanticVersionNumber versionNumberRegexString)
				ifTrue: [GtGemStoneSemanticVersionNumber readFromString: versionString]
				ifFalse: [GtGemStoneSemanticVersionNumber zero] ]

]

{ #category : #accessing }
GtGemStoneSession >> username [

	^ connector username
]

{ #category : #accessing }
GtGemStoneSession >> versionedEvaluator [

	^ evaluator versionedEvaluator
]

{ #category : #'accessing - remote properties' }
GtGemStoneSession >> writtenObjects [

	^ (self scriptEvaluation
			script: 'System _writtenObjects';
			returnProxy) evaluateAndWait
]
