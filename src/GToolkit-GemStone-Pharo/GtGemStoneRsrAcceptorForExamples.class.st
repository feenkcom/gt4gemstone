Class {
	#name : #GtGemStoneRsrAcceptorForExamples,
	#superclass : #Object,
	#instVars : [
		'port',
		'failure',
		'events'
	],
	#category : #'GToolkit-GemStone-Pharo-Examples'
}

{ #category : #actions }
GtGemStoneRsrAcceptorForExamples >> cancelWaitForConnection [
	events
		add: {#cancel.
				port}
]

{ #category : #actions }
GtGemStoneRsrAcceptorForExamples >> ensureListening [
	events
		add: {#listen.
				port}.
	failure ifNotNil: [ failure signal ]
]

{ #category : #accessing }
GtGemStoneRsrAcceptorForExamples >> port [
	^ port
]

{ #category : #accessing }
GtGemStoneRsrAcceptorForExamples >> port: aPort failure: anException events: aCollection [
	port := aPort.
	failure := anException.
	events := aCollection
]
