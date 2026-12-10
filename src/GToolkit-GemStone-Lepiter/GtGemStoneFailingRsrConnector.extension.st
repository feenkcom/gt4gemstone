Extension { #name : #GtGemStoneFailingRsrConnector }

{ #category : #'*GToolkit-GemStone-Lepiter' }
GtGemStoneFailingRsrConnector class >> leJsonV4AttributeMapping [
	"Answer the Array of attribute to store keys.
	Subclasses should override this with their attributes."

	^ super leJsonV4AttributeMapping copyWithoutAll: 
		(#(setupFailure logoutFailure) collect: [ :aSymbol |
			aSymbol -> aSymbol ])
]

{ #category : #'*GToolkit-GemStone-Lepiter' }
GtGemStoneFailingRsrConnector class >> leJsonV4Name [

	^ 'gemstoneFailingGciConnector'
]
