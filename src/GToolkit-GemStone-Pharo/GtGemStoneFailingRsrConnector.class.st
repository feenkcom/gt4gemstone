Class {
	#name : #GtGemStoneFailingRsrConnector,
	#superclass : #GtGemStoneGciConnector,
	#instVars : [
		'rawSession',
		'setupFailure',
		'logoutCount',
		'logoutFailure'
	],
	#category : #'GToolkit-GemStone-Pharo-Examples'
}

{ #category : #accessing }
GtGemStoneFailingRsrConnector class >> leJsonV4AttributeMapping [
	"Answer the Array of attribute to store keys.
	Subclasses should override this with their attributes."

	^ super leJsonV4AttributeMapping copyWithoutAll: 
		(#(setupFailure logoutFailure) collect: [ :aSymbol |
			aSymbol -> aSymbol ])
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector class >> leJsonV4Name [

	^ 'gemstoneFailingGciConnector'
]

{ #category : #initialization }
GtGemStoneFailingRsrConnector >> initialize [
	super initialize.
	setupFailure := Error new messageText: 'Unable to set up the RSR connection'.
	logoutCount := 0
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> logoutCount [
	^ logoutCount
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> logoutCount: anObject [
	logoutCount := anObject
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> logoutFailure: anError [
	logoutFailure := anError
]

{ #category : #connecting }
GtGemStoneFailingRsrConnector >> logoutNbNoError [
	logoutCount := logoutCount + 1.
	logoutFailure ifNotNil: [ :error | error signal ]
]

{ #category : #connecting }
GtGemStoneFailingRsrConnector >> newSession [
	rawSession := GsSession new
			sessionParameters: self computeGsSessionsParameters;
			gciInterface: self;
			yourself.
	GsSession addSession: rawSession.
	^ rawSession
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> rawSession [
	^ rawSession
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> rawSession: anObject [
	rawSession := anObject
]

{ #category : #accessing }
GtGemStoneFailingRsrConnector >> setupFailure [
	^ setupFailure
]

{ #category : #connecting }
GtGemStoneFailingRsrConnector >> setupRsrConnection: aGsSession [
	setupFailure signal
]
