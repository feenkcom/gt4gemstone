Class {
	#name : #GtGemStoneGciConnectorExamples,
	#superclass : #Object,
	#category : #'GToolkit-GemStone-Pharo-Examples'
}

{ #category : #examples }
GtGemStoneGciConnectorExamples >> listenerPortRangeExhausted [
	<gtExample>
	| failures events reportedError |
	failures := Dictionary new
			at: 10800
				put: (GtGemStoneListenerSocketErrorForExamples new
						tag: #(nil AddressInUse);
						yourself);
			at: 10801 put: RsrInvalidBind new;
			yourself.
	events := OrderedCollection new.
	[ self
		selectListenerFrom: (10800 to: 10801)
		failures: failures
		events: events ] on: RsrInvalidBind do: [ :error | reportedError := error ].
	self assert: reportedError isNotNil.
	self
		assert: (reportedError messageText includesSubstring: 'Cannot bind to any port in range').
	self
		assert: events asArray
		equals: #(#(listen 10800) #(cancel 10800) #(listen 10801) #(cancel 10801)).
	^ events
]

{ #category : #examples }
GtGemStoneGciConnectorExamples >> nextPortAfterBindAndListenCollisions [
	<gtExample>
	| failures events acceptor |
	failures := Dictionary new
			at: 10800 put: RsrInvalidBind new;
			at: 10801
				put: (GtGemStoneListenerSocketErrorForExamples new
						tag: #(nil AddressInUse);
						yourself);
			yourself.
	events := OrderedCollection new.
	acceptor := self
			selectListenerFrom: (10800 to: 10803)
			failures: failures
			events: events.
	self assert: acceptor port equals: 10802.
	self
		assert: events asArray
		equals: #(#(listen 10800) #(cancel 10800) #(listen 10801) #(cancel 10801) #(listen 10802)).
	^ events
]

{ #category : #private }
GtGemStoneGciConnectorExamples >> selectListenerFrom: aPortRange failures: failures events: events [
	| selectListener |
	selectListener := Smalltalk compiler
			source: GtGemStoneGciConnector new rsrListenerSelectionSource;
			evaluate.
	^ selectListener
		value: aPortRange
		value: [ :port | 
			GtGemStoneRsrAcceptorForExamples new
				port: port
					failure: (failures at: port ifAbsent: [ nil ])
					events: events;
				yourself ]
]

{ #category : #examples }
GtGemStoneGciConnectorExamples >> unrelatedSocketErrorStopsListenerSelection [
	<gtExample>
	| failure failures events reportedError |
	failure := GtGemStoneListenerSocketErrorForExamples new
			tag: #(nil PermissionDenied);
			yourself.
	failures := Dictionary new
			at: 10800 put: failure;
			yourself.
	events := OrderedCollection new.
	[ self
		selectListenerFrom: (10800 to: 10801)
		failures: failures
		events: events ] on: SocketError do: [ :error | reportedError := error ].
	self assert: reportedError == failure.
	self assert: events asArray equals: #(#(listen 10800) #(cancel 10800)).
	^ events
]
