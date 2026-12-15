Class {
	#name : #GtRemoteGemstoneExamplesSessionBuilder,
	#superclass : #Object,
	#category : #'GToolkit-RemoteExamples-GemStone'
}

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder class >> createAndStartSession [
	^ self new createAndStartSession
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder class >> createAndStartSessionForConnector: aConnector [
	^ self new 
		createAndStartSessionForConnector: aConnector
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder class >> createConnectorNamed: aConnectorName [
	^ self new 
		createConnectorNamed: aConnectorName
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder class >> createSessionForConnector: aConnector [
	^ self new
		createSessionForConnector: aConnector

]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createAndStartSession [
	^ self createSession 
		connect;
		yourself
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createAndStartSessionForConnector: aConnector [
	^ (self createSessionForConnector: aConnector)
		connect;
		yourself

]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createConnector [
	^ self createConnectorNamed: nil
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createConnectorNamed: aConnectorName [
	| defaultConnectorName connector |
	defaultConnectorName := GtGemStoneSessionRegistry default defaultConnectorName.
	defaultConnectorName = GtGemStoneNullConnector connectorName
		ifTrue: [ ^ self createLocalConnectorNamed: aConnectorName ].
	connector := GtGemStoneSessionRegistry default
			connectorNamed: defaultConnectorName
			ifPresent: [ :aConnector | aConnector copy ]
			ifAbsent: [ GtGemStoneSessionRegistry default connectors
					ifEmpty: [ ^ self createLocalConnectorNamed: aConnectorName ]
					ifNotEmpty: [ :connectors | connectors anyOne copy ] ].
	connector
		username: 'SystemUser';
		password: 'swordfish';
		registry: nil.
	connector name: aConnectorName.
	^ connector
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createLocalConnectorNamed: aConnectorName [
	| availableConnectors connector libraryDirectory netldi |
	availableConnectors := GtGemStoneSessionRegistry default connectors.
	availableConnectors ifNotEmpty: 
			[| anyOne |
			anyOne := availableConnectors anyOne.
			libraryDirectory := anyOne libraryPath.
			netldi := anyOne netldi].
	(libraryDirectory isNil or: [libraryDirectory isDirectory not])
		ifTrue: 
			[libraryDirectory := FileLocator imageDirectory / 'remote-gemstone'.
			netldi := 'gs64ldi'].
	self assert: libraryDirectory isDirectory
		description: 
			['FileReference is not a directory: ' , libraryDirectory fullName].
	connector := (GtGemStoneGciConnector new)
				gemstoneVersion: GtGemStoneGciConnector defaultGemStoneVersion;
				libraryPath: libraryDirectory;
				host: 'localhost';
				netldi: netldi;
				stone: 'gs64stone';
				username: 'SystemUser';
				password: 'swordfish'.
	aConnectorName ifNotNil: [connector name: aConnectorName].
	^connector
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createSession [
	"Answer a running server.
	This assumes:
	- The GemStone server is running with Gt loaded
	- Default usernames and passwords
	- The library is available in {imageDirectory}/remote-gemstone/{gemstoneVersion}"
	| connector newSession |

	connector := self createConnector.

	newSession := GtGemStoneSession new 
		connector: connector.
	connector registry ifNotNil: [ :registry |
		newSession sessionId: (registry
			nextSessionIdForConnector: connector) ].
	^ newSession
]

{ #category : #accessing }
GtRemoteGemstoneExamplesSessionBuilder >> createSessionForConnector: aConnector [
	^ GtGemStoneSession new
		connector: aConnector;
		yourself

]
