"
I exemplify how the GemStone tools turn the method references they take ({{gtClass:GtLGemStoneMethodReference}}, with an environmentId) into the {{gtClass:GtLMethodReference}} that their results name. No GemStone session is needed.
"
Class {
	#name : #GtLGemStoneMethodReferenceExamples,
	#superclass : #Object,
	#category : #'GToolkit-GemStone-Pharo-MCP'
}

{ #category : #examples }
GtLGemStoneMethodReferenceExamples >> classSideReferenceAsMethodReference [
	"The environment is not part of the method reference: the results name the method as the Pharo tools do"

	<gtExample>
	| aGemStoneReference aMethodReference |
	aGemStoneReference := GtLGemStoneMethodReference new
			methodClassName: #Collection;
			methodName: #withAll:;
			classSide: true;
			environmentId: 1;
			yourself.
	aMethodReference := aGemStoneReference asMethodReference.
	self assert: aMethodReference signatureString equals: 'Collection class>>#withAll:'.
	self assert: aMethodReference methodClassName isSymbol not.
	self
		assert: aMethodReference
		equals: (GtLMethodReference fromString: 'Collection class>>#withAll:').
	^ aMethodReference
]

{ #category : #examples }
GtLGemStoneMethodReferenceExamples >> instanceSideReferenceAsMethodReference [
	<gtExample>
	| aGemStoneReference aMethodReference |
	aGemStoneReference := GtLGemStoneMethodReference new
			methodClassName: 'Dictionary';
			methodName: 'at:put:';
			yourself.
	aMethodReference := aGemStoneReference asMethodReference.
	self assert: aMethodReference signatureString equals: 'Dictionary>>#at:put:'.
	self
		assert: aMethodReference
		equals: (GtLMethodReference fromString: 'Dictionary>>#at:put:').
	^ aMethodReference
]

{ #category : #examples }
GtLGemStoneMethodReferenceExamples >> resultWithGemStoneSourceNamesTheReference [
	"A result that a GemStone tool builds names the method by its method reference"

	<gtExample>
	| aMethod aJson |
	aMethod := GtLMethodWithSource new
			methodReference: (GtLGemStoneMethodReference new
					methodClassName: 'Dictionary';
					methodName: 'at:';
					yourself) asMethodReference;
			sourceCode: 'at: aKey ^ self at: aKey ifAbsent: [ nil ]';
			yourself.
	aJson := GtMagritteJSONDataExporter exportObject: aMethod.
	self assert: (aJson at: 'methodReference') equals: 'Dictionary>>#at:'.
	^ aJson
]
