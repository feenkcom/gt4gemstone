Class {
	#name : #GtGemStoneGciConnector,
	#superclass : #GtGemStoneConnector,
	#instVars : [
		'stone',
		'netldi',
		'username',
		'password',
		'hostUsername',
		'hostPassword',
		'libraryPath',
		'gemstoneVersion',
		'autoLogoutEnabled',
		'logoutPostponable',
		'logoutPostponeDuration'
	],
	#category : #'GToolkit-GemStone-Pharo-Client'
}

{ #category : #accessing }
GtGemStoneGciConnector class >> defaultGemStoneVersion [
	"Answer the default GemStone version.
	If there is a local installation, use it's number."
	| fallbackVersion remoteGemstone regEx |

	fallbackVersion := '3.7.2.1'.
	remoteGemstone := FileLocator imageDirectory / 'remote-gemstone'.
	remoteGemstone exists ifFalse: [ ^ fallbackVersion ].

	regEx := '\d+(\.\d+)+' asRegex.
	^ remoteGemstone directories
		detect: [ :dir | regEx matches: dir basename ]
		ifFound: [ :dir | dir basename ]
		ifNone: [ fallbackVersion ].
]

{ #category : #accessing }
GtGemStoneGciConnector class >> defaultLogoutPostponeDuration [

	^ 15 minutes

]

{ #category : #accessing }
GtGemStoneGciConnector >> autoLogoutEnabled [

	^ autoLogoutEnabled

]

{ #category : #accessing }
GtGemStoneGciConnector >> autoLogoutEnabled: aBoolean [

	autoLogoutEnabled := aBoolean

]

{ #category : #accessing }
GtGemStoneGciConnector >> computeGsSessionsParameters [
	"Compute sessions prameters as it will be done by GsSession"
	^GsSessionParameters 
		newForStoneName: self stone 
		host: self host 
		netldi: self netldi .
]

{ #category : #connecting }
GtGemStoneGciConnector >> connectionForSession: aGsSession [
	"Answer the RsrConnection associated with the supplied session"
	<return: #RsrConnection>

	^ self setupRsrConnection: aGsSession
]

{ #category : #accessing }
GtGemStoneGciConnector >> defaultLibraryPath [
	"If it exists, answer the path set up by the gt4gemstone development script"
	| remoteGemstone fields dirs libPath majorMinor |

	remoteGemstone := FileLocator imageDirectory / 'remote-gemstone'.
	remoteGemstone isDirectory ifFalse: [ ^ nil ].
	"First check to see if the default version directory exists"
	libPath := remoteGemstone / gemstoneVersion.
	libPath isDirectory ifTrue: [ ^ remoteGemstone ].

	"If not, try anything that matches the major and minor version numbers from the default version"
	fields := gemstoneVersion splitOn: $..
	majorMinor := fields first, '.', fields second.
	dirs := remoteGemstone childrenMatching: majorMinor, '*'.
	dirs := dirs select: #isDirectory.
	dirs size = 1 ifTrue: [ ^ dirs first parent ].
	^ nil.
]

{ #category : #accessing }
GtGemStoneGciConnector >> gemstoneVersion [
	^ gemstoneVersion
]

{ #category : #accessing }
GtGemStoneGciConnector >> gemstoneVersion: anObject [
	gemstoneVersion := anObject
]

{ #category : #ui }
GtGemStoneGciConnector >> gtLiveFor: aView [
	<gtView>

	^ aView explicit
		title: 'Live';
		priority: 10;
		stencil: [ (GtGemStoneGciConnectorWidget 
			onConnector: self
			propertiesFile: self propertiesFile )
				padding: (BlInsets all: 5) ]
]

{ #category : #accessing }
GtGemStoneGciConnector >> hostPassword [
	^ hostPassword
]

{ #category : #accessing }
GtGemStoneGciConnector >> hostPassword: anObject [
	hostPassword := anObject
]

{ #category : #accessing }
GtGemStoneGciConnector >> hostUsername [
	^ hostUsername
]

{ #category : #accessing }
GtGemStoneGciConnector >> hostUsername: anObject [
	hostUsername := anObject
]

{ #category : #initialization }
GtGemStoneGciConnector >> initialize [

	super initialize.
	stone := 'gs64stone'.
	netldi := 'gs64ldi'.
	username := 'DataCurator'.
	password := 'swordfish'.
	gemstoneVersion := self class defaultGemStoneVersion.
	autoLogoutEnabled := false.
	logoutPostponable := false.
	logoutPostponeDuration := self class defaultLogoutPostponeDuration

]

{ #category : #testing }
GtGemStoneGciConnector >> isAutoLogoutEnabled [

	^ autoLogoutEnabled

]

{ #category : #testing }
GtGemStoneGciConnector >> isLogoutPostponable [

	^ logoutPostponable

]

{ #category : #accessing }
GtGemStoneGciConnector >> libraryPath [
	<return: #FileReference>

	^ libraryPath ifNil: [ self defaultLibraryPath ]
]

{ #category : #accessing }
GtGemStoneGciConnector >> libraryPath: aFileReference [

	libraryPath := aFileReference
]

{ #category : #private }
GtGemStoneGciConnector >> loggedInSession [
	<return: #GsSession>
	| session |

	session := GsSession
		newForGsVersion: self gemstoneVersion
		threadSafe: true
		stone: self stone
		host: self host
		netldi: self netldi.
	session sessionParameters gemResource 
		name: self serviceName.
		
	session 
		loginWithGsUser: username 
		password: password 
		hostUserId: hostUsername 
		hostPassword: hostPassword.
	
	^ session
]

{ #category : #accessing }
GtGemStoneGciConnector >> logoutPostponable [

	^ logoutPostponable

]

{ #category : #accessing }
GtGemStoneGciConnector >> logoutPostponable: aBoolean [

	logoutPostponable := aBoolean

]

{ #category : #accessing }
GtGemStoneGciConnector >> logoutPostponeDuration [

	^ logoutPostponeDuration

]

{ #category : #accessing }
GtGemStoneGciConnector >> logoutPostponeDuration: aDuration [

	logoutPostponeDuration := aDuration

]

{ #category : #accessing }
GtGemStoneGciConnector >> netldi [
	^ netldi
]

{ #category : #accessing }
GtGemStoneGciConnector >> netldi: anObject [
	netldi := anObject
]

{ #category : #connecting }
GtGemStoneGciConnector >> newSession [
	"Answer the session defined by the receiver"
	<return: #GsSession>

	GciInterface libraryDirectory: self libraryPath fullName.
	^ self loggedInSession. 
]

{ #category : #accessing }
GtGemStoneGciConnector >> password [
	^ password
]

{ #category : #accessing }
GtGemStoneGciConnector >> password: anObject [
	password := anObject
]

{ #category : #private }
GtGemStoneGciConnector >> rsrListenerSelectionSource [
	^ '[ :portRange :newAcceptor |
		| acceptor |
		portRange
			detect: [ :port |
				| listening |
				acceptor := newAcceptor value: port.
				listening := false.
				[ [ acceptor ensureListening.
					listening := true ]
					on: RsrInvalidBind, SocketError
					do: [ :error |
						((error isKindOf: RsrInvalidBind) or: [
							error number = 2362 and: [
								(error gsArguments at: 2 ifAbsent: [ nil ]) == #AddressInUse ] ])
							ifFalse: [ error pass ] ] ]
					ensure: [ listening ifFalse: [ acceptor cancelWaitForConnection ] ].
				listening ]
			ifNone: [ RsrInvalidBind signal:
				''Cannot bind to any port in range '' , portRange printString ].
		acceptor ]'
]

{ #category : #private }
GtGemStoneGciConnector >> setupRsrConnection: gsSession [
	<return: #RsrConnection>
	| detailBytes initiator thePort token |
	detailBytes := gsSession
			executeStringAndFetchResultByteArray: '| acceptor port detailBytes |
		acceptor := ' , self rsrListenerSelectionSource
					, '
			value: (10800 to: 10805)
			value: [ :portToTry | RsrGciAcceptConnection port: portToTry ].
		SessionTemps current
			at: #PendingConnectionAcceptor
			put: acceptor.
		port := acceptor listeningPort.
		detailBytes := ByteArray new: 18.
		detailBytes unsigned16At: 1 put: port.
		detailBytes
			replaceFrom: 3
			to: 18
			with: acceptor token bytes.
		detailBytes'
			maxResultSize: 1024.
	gsSession
		executeStringAndDetachNb: '| connection resolverClass |
		connection := (SessionTemps current at: #PendingConnectionAcceptor) waitForConnection.
		SessionTemps current removeKey: #PendingConnectionAcceptor.
		"UNCOMMENT THESE LINES TO ADD TRACING TO RSR"
		"connection log addSink: (RsrCustomSink action: [:message | GsFile gciLogServer: message ]).
		connection log verbosity: connection log levelTrace."
		
		"Add a merker indicating that the GemStone session was started from GT."
		SessionTemps current at: #GT_GEMSTONE_SESSION_MARKER put: true.
		
		GsFile gciLogServer: ''about to waitUntilClose''.
		connection waitUntilClose.'.
	thePort := detailBytes unsignedShortAt: 1 bigEndian: true.
	token := RsrToken bytes: (detailBytes copyFrom: 3 to: 18).
	initiator := RsrGciInitiateConnection
			host: host
			port: thePort
			token: token.
	^ initiator connect
]

{ #category : #accessing }
GtGemStoneGciConnector >> stone [
	^ stone
]

{ #category : #accessing }
GtGemStoneGciConnector >> stone: anObject [
	stone := anObject
]

{ #category : #accessing }
GtGemStoneGciConnector >> username [
	^ username
]

{ #category : #accessing }
GtGemStoneGciConnector >> username: anObject [
	username := anObject
]
