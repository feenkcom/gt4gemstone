"
Examples for browsing methods implemented in GemStone from a GemStone method coder.
"
Class {
	#name : #GtGemStoneMethodCoderModelExamples,
	#superclass : #Object,
	#category : #'GToolkit-GemStone-Lepiter-Examples'
}

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> emptyGemStoneMethodCodersModel [
	<gtExample>
	| aModel |
	aModel := GtGemStoneMethodCodersModel
		forMethodSpecifications: (GtGemStoneMethodsSpecification forGsMethods: #())
		inSession: nil.

	self assert: aModel class equals: GtGemStoneMethodCodersModel.
	self assert: aModel coders isEmpty.
	^ aModel
]

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> emptyGemStoneSendersResult [
	<gtExample>
	| aSpecification aModel |
	aSpecification := GtGemStoneMethodsSpecification forGsMethods: #().
	aModel := GtGemStoneMethodCodersModel
		forMethodSpecifications: aSpecification
		inSession: nil.

	self assert: aSpecification size equals: 0.
	self assert: aModel coders isEmpty.
	^ aModel
]

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> exampleExecutionActions [
	<gtExample>
	| aCoder addOns |
	aCoder := GtGemStoneMethodCoderModel new.
	aCoder session: Object new.
	addOns := GtCoderAddOns new.
	aCoder
		exampleAstFor: (aCoder computeAst: 'sample <gtExample> ^ 42')
		into: addOns
		viewModel: nil.
	self assert: addOns contextActions size equals: 4.
	self
		assert: (addOns contextActions collect: #title) asArray
		equals: #('Evaluate and inspect example result' 'Evaluate example' 'Inspect example object' 'Debug example').
	^ addOns
]

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> localInstanceVariableReferencesOfASharedClass [
	"A GemStone method of a class that exists in Pharo too: the context menu of an instance variable offers its local references.
	The variable token is a String, the instance variable names of the class are Symbols"

	<gtExample>
	<return: #GtGemStoneMethodCoderModel>
	| coder viewModel node addOns |
	coder := GtGemStoneMethodCoderModel new.
	coder
		initializeForClassName: #Association
		isMeta: false
		selector: #printKey
		sourceString: 'printKey ^ key printString'
		protocol: #accessing.
	viewModel := coder asCoderViewModel.
	viewModel moveCursorTo: 12.
	node := coder nodeFrom: viewModel.
	self assert: node name value equals: 'key'.
	self assert: (coder isLocalInstanceVariable: node).
	addOns := GtCoderAddOns new.
	coder
		addLocalInstanceVariableReferencesMenuAddOnsAst: coder astSync
		to: addOns
		from: viewModel.
	self
		assert: (addOns contextMenuActions collect: [ :each | each title asString ]) asArray
		equals: #('Browse local references key').
	^ coder
]

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> ordinaryMethodsHaveNoExampleActions [
	<gtExample>
	| aCoder addOns |
	aCoder := GtGemStoneMethodCoderModel new.
	aCoder session: Object new.
	addOns := GtCoderAddOns new.
	aCoder
		exampleAstFor: (aCoder computeAst: 'sample ^ 42')
		into: addOns
		viewModel: nil.
	self assert: addOns contextActions isEmpty.
	aCoder
		exampleAstFor: (aCoder computeAst: 'sample: anObject <gtExample> ^ anObject')
		into: addOns
		viewModel: nil.
	self assert: addOns contextActions isEmpty.
	aCoder session: nil.
	aCoder
		exampleAstFor: (aCoder computeAst: 'sample <gtExample> ^ 42')
		into: addOns
		viewModel: nil.
	self assert: addOns contextActions isEmpty.
	^ addOns
]

{ #category : #examples }
GtGemStoneMethodCoderModelExamples >> renamePageVariableInGemStoneSnippet [
	"Renaming a page variable in a Pharo snippet renames it in the GemStone snippets of the page too; the name is a Symbol"

	<gtExample>
	<return: #GtGemStoneSnippetCoderModel>
	| coder |
	coder := GtGemStoneSnippetCoderModel new.
	coder currentSourceString: 'x := x + 1.
y := x'.
	coder renameImplicitTemporary: #x to: 'z'.
	self assert: coder currentSourceString equals: 'z := z + 1.
y := z'.
	^ coder
]
