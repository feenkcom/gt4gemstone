"
Examples of GtGsClassMigration. They act on GemStone classes and run only in the stone; in GT each answers an unrun migration.

Each example defines its classes in a new SymbolDictionary that is not in the session's symbol list, and gives the migration a symbol list of that dictionary (and Globals), so the session's classes are not rebuilt. The examples still create new class versions, which are left to the runner's abort or to being unreferenced, and a run removes the session's ClassOrganizer cache.
"
Class {
	#name : #GtGsClassMigrationExamples,
	#superclass : #Object,
	#category : #'GToolkit-GemStone'
}

{ #category : #asserting }
GtGsClassMigrationExamples >> assert: aBoolean [
	^ self
		gtDo: [ super assert: aBoolean ]
		gemstoneDo: [ aBoolean ifFalse: [ TestResult failure signal: 'Assertion failed' ] ]
]

{ #category : #asserting }
GtGsClassMigrationExamples >> assert: actual equals: expected [
	^ self
		gtDo: [ super assert: actual equals: expected ]
		gemstoneDo: [ actual = expected
				ifFalse: [ TestResult failure
						signal: actual printString , ' is not equal to ' , expected printString ] ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> cascadeRebuildsEachClassOnce [
	"X1 <- Y <- W1 <- V with X1 and W1 redefined: V is below the old W1, which is below Y, which is below the old X1."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary x1 y w1 v newW1 migration |
			dictionary := SymbolDictionary new.
			x1 := self
					define: 'ExampleX1'
					superclass: Object
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x1
					in: dictionary.
			w1 := self
					define: 'ExampleW1'
					superclass: y
					in: dictionary.
			v := self
					define: 'ExampleV'
					superclass: w1
					in: dictionary.
			self
				define: 'ExampleX1'
				superclass: Object
				instVarNames: #(addedToX1)
				in: dictionary.
			newW1 := self
					define: 'ExampleW1'
					superclass: y
					instVarNames: #(addedToW1)
					in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleX1 ExampleW1);
					migrate;
					yourself.
			self assert: migration hasProblems not.
			self
				assert: migration roots asArray
				equals: {w1.
						x1}.
			self
				assert: (self oldVersionsOf: migration)
				equals: {y.
						newW1.
						v}.
			self assert: y classHistory size equals: 2.
			self assert: w1 classHistory size equals: 3.
			self assert: v classHistory size equals: 2.
			self
				assert: (dictionary at: #ExampleV) superclass == (dictionary at: #ExampleW1).
			self
				assert: (dictionary at: #ExampleW1) superclass == (dictionary at: #ExampleY).
			self
				assert: (dictionary at: #ExampleY) superclass == (dictionary at: #ExampleX1).
			self
				assert: (dictionary at: #ExampleV) allInstVarNames asArray
				equals: #(addedToX1 addedToW1).
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> compile: aSourceString in: aBehavior [
	"Compiled with the session's symbol list, as the migration recompiles methods, so the source must not refer to the example classes."

	^ aBehavior
		compileMethod: aSourceString
		dictionaries: System myUserProfile symbolList
		category: 'examples'
		environmentId: 0
]

{ #category : #private }
GtGsClassMigrationExamples >> define: aName superclass: aClass category: aString in: aDictionary [
	^ (self
		define: aName
		superclass: aClass
		instVarNames: #()
		in: aDictionary)
		category: aString;
		yourself
]

{ #category : #private }
GtGsClassMigrationExamples >> define: aName superclass: aClass in: aDictionary [
	^ self
		define: aName
		superclass: aClass
		instVarNames: #()
		in: aDictionary
]

{ #category : #private }
GtGsClassMigrationExamples >> define: aName superclass: aClass instVarNames: anArray classInstVarNames: anotherArray in: aDictionary [
	^ aClass
		subclass: aName
		instVarNames: anArray
		classVars: #()
		classInstVars: anotherArray
		poolDictionaries: #()
		inDictionary: aDictionary
		options: #()
]

{ #category : #private }
GtGsClassMigrationExamples >> define: aName superclass: aClass instVarNames: anArray in: aDictionary [
	^ self
		define: aName
		superclass: aClass
		instVarNames: anArray
		classInstVarNames: #()
		in: aDictionary
]

{ #category : #examples }
GtGsClassMigrationExamples >> dryRunReportsWhatMigrateRebuilds [
	"A dry run changes no class and reports the classes that a migration then rebuilds, in the same order."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c d dryRun migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			d := self
					define: 'ExampleD'
					superclass: a
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			dryRun := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					dryRun;
					yourself.
			self assert: dryRun hasRun.
			self assert: dryRun isDryRun.
			self assert: dryRun hasProblems not.
			self assert: dryRun rebuilt isEmpty.
			self assert: dryRun rebuiltCount equals: 3.
			self
				assert: dryRun classesToRebuild
				equals: {b.
						d.
						c}.
			self
				assert: ({b.
						c.
						d} collect: [ :each | each classHistory size ])
				equals: #(1 1 1).
			self assert: (dictionary at: #ExampleB) == b.
			self assert: b superclass == a.
			self
				assert: dryRun logLines asArray
				equals: #('scope: 1 class names from a class name list' 'would rebuild ExampleB under ExampleA' 'would rebuild ExampleD under ExampleA' 'would rebuild ExampleC under ExampleB' 'dry run, 3 classes would be rebuilt, 0 problems, scope: 1 class names from a class name list').
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration isDryRun not.
			self assert: (self oldVersionsOf: migration) equals: dryRun classesToRebuild.
			dryRun ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> failingRebuildRecordsProblem [
	"The new A defines the instance variable that B defines, so B cannot be rebuilt, and C, below B, is not rebuilt."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c migration messageText |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					instVarNames: #(shared)
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(shared)
				in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self
				assert: migration classesToRebuild
				equals: {b.
						c}.
			self assert: migration rebuilt isEmpty.
			self assert: (dictionary at: #ExampleB) == b.
			self assert: b classHistory size equals: 1.
			self assert: migration problems size equals: 2.
			self assert: (migration problems first beginsWith: 'ExampleB: ').
			self
				assert: (migration problems first
						findString: 'after creating the new version'
						startingAt: 1)
				equals: 0.
			self
				assert: migration problems last asString
				equals: 'ExampleB: still stale after the rebuild'.
			self
				assert: (migration logLines
						includes: 'not rebuilding ExampleC: ExampleB was not rebuilt').
			self
				assert: migration logLines last
				equals: '0 classes rebuilt, 2 problems, scope: 1 class names from a class name list'.
			messageText := [ migration signalIfProblems.
				nil ] on: Error do: [ :ex | ex messageText ].
			self
				assert: messageText asString
				equals: 'rebuildStaleSubclasses: 2 problems, see log'.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> failureAfterCreatingTheNewVersionIsAProblem [
	"B's comment is not a String, so copying it to the new version of B fails; C is rebuilt under that new version."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			b _extraDictAt: #comment put: 42.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration problems size equals: 1.
			self
				assert: (migration problems first
						beginsWith: 'ExampleB: rebuild failed after creating the new version: ').
			self assert: (dictionary at: #ExampleB) ~~ b.
			self assert: (self oldVersionsOf: migration) equals: {c}.
			self
				assert: (dictionary at: #ExampleC) superclass == (dictionary at: #ExampleB).
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> inStone: aBlock [
	"The migration acts on GemStone classes: in GT, answer an unrun migration."

	^ self gtDo: [ GtGsClassMigration new ] gemstoneDo: aBlock
]

{ #category : #examples }
GtGsClassMigrationExamples >> indexableAndByteSubclassesKeepTheirFormat [
	"A new class-instance variable makes a new version of A without instance variables, which byte classes cannot have."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a newA migration newBytes newIndexable |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			a
				byteSubclass: 'ExampleBytes'
				classVars: #()
				classInstVars: #()
				poolDictionaries: #()
				inDictionary: dictionary
				options: #().
			a
				indexableSubclass: 'ExampleIndexable'
				instVarNames: #(value)
				classVars: #()
				classInstVars: #()
				poolDictionaries: #()
				inDictionary: dictionary
				options: #().
			newA := self
					define: 'ExampleA'
					superclass: Object
					instVarNames: #()
					classInstVarNames: #(added)
					in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration hasProblems not.
			self assert: migration rebuilt size equals: 2.
			newBytes := dictionary at: #ExampleBytes.
			newIndexable := dictionary at: #ExampleIndexable.
			self assert: newBytes superclass == newA.
			self assert: newBytes isBytes.
			self assert: (newBytes new: 2) size equals: 2.
			self assert: newIndexable superclass == newA.
			self assert: newIndexable isIndexable.
			self assert: newIndexable isBytes not.
			self assert: newIndexable instVarNames asArray equals: #(value).
			self assert: (newIndexable new: 3) size equals: 3.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> lastScopeReplacesTheOthers [
	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration |
			migration := (self migrationFor: SymbolDictionary new)
					sourceString: 'Object subclass: ''ParsedA''';
					yourself.
			self assert: migration scopeNames asArray equals: #(ParsedA).
			self assert: migration definitionCount equals: 1.
			migration classNames: #(ExampleA ExampleB).
			self
				assert: migration scopeNames asSortedCollection asArray
				equals: #(ExampleA ExampleB).
			self assert: migration definitionCount isNil.
			self assert: migration scopeDescription equals: 'a class name list'.
			migration sourceString: 'Object subclass: ''ParsedC'''.
			self assert: migration scopeNames asArray equals: #(ParsedC).
			self assert: migration scopeDescription equals: 'a source string'.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> methodCompileFailureRecordsProblem [
	"The new A no longer defines the instance variable that a method of B reads."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					instVarNames: #(value)
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			self compile: 'readValue ^ value' in: b.
			self compile: 'answer ^ 42' in: b.
			self
				define: 'ExampleA'
				superclass: Object
				in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: (self oldVersionsOf: migration) equals: {b}.
			self assert: ((dictionary at: #ExampleB) includesSelector: #answer).
			self assert: ((dictionary at: #ExampleB) includesSelector: #readValue) not.
			self
				assert: (migration problems collect: [ :each | each asString ]) asArray
				equals: #('ExampleB>>readValue failed to compile').
			self
				assert: migration logLines asArray
				equals: #('scope: 1 class names from a class name list' 'rebuilding ExampleB under ExampleA version 2' 'PROBLEM ExampleB>>readValue failed to compile' '1 classes rebuilt, 1 problems, scope: 1 class names from a class name list').
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> migrationFor: aDictionary [
	^ self
		migrationOn: (SymbolList
				with: aDictionary
				with: (System myUserProfile symbolList objectNamed: #Globals))
]

{ #category : #private }
GtGsClassMigrationExamples >> migrationOn: aSymbolList [
	^ GtGsClassMigration new
		symbolList: aSymbolList;
		logBlock: [ :aString |  ];
		yourself
]

{ #category : #examples }
GtGsClassMigrationExamples >> missingSourceFileSignals [
	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration messageText |
			migration := (self migrationOn: (SymbolList with: SymbolDictionary new))
					sourceFile: '/nonexistent-GtGsClassMigrationExamples/source.gs';
					yourself.
			messageText := [ migration dryRun.
				nil ] on: Error do: [ :ex | ex messageText ].
			self
				assert: messageText asString
				equals: 'rebuildStaleSubclasses: cannot open /nonexistent-GtGsClassMigrationExamples/source.gs'.
			self assert: migration logLines isEmpty.
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> oldVersionsOf: aMigration [
	^ (aMigration rebuilt collect: [ :each | each key ]) asArray
]

{ #category : #examples }
GtGsClassMigrationExamples >> outOfScopeStaleClassLeftAlone [
	"Y is stale below the old X, which is not in scope."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b x y migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			x := self
					define: 'ExampleX'
					superclass: Object
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			self
				define: 'ExampleX'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration hasProblems not.
			self assert: migration roots asArray equals: {a}.
			self assert: (self oldVersionsOf: migration) equals: {b}.
			self
				assert: (dictionary at: #ExampleB) superclass == (dictionary at: #ExampleA).
			self assert: (dictionary at: #ExampleY) == y.
			self assert: y superclass == x.
			self assert: x classHistory last ~~ x.
			migration ]
]

{ #category : #'examples - scope' }
GtGsClassMigrationExamples >> packageScopeIsExactCategories [
	"A package scope holds the classes whose category is one of the package names, not those of a longer category such as ExampleCat-Sub. B is rebuilt because it is below A, whatever its own package."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b x y migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					category: 'ExampleCat'
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					category: 'ExampleOther'
					in: dictionary.
			x := self
					define: 'ExampleX'
					superclass: Object
					category: 'ExampleCat-Sub'
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x
					category: 'ExampleCat-Sub'
					in: dictionary.
			self
				redefine: 'ExampleA'
				category: 'ExampleCat'
				in: dictionary.
			self
				redefine: 'ExampleX'
				category: 'ExampleCat-Sub'
				in: dictionary.
			migration := (self migrationFor: dictionary)
					sourcePackages: #('ExampleCat' 'ExampleUnused');
					yourself.
			self assert: migration scopeNames asArray equals: #(ExampleA).
			self assert: migration scopeDescription equals: '2 packages'.
			self assert: migration scopeObject equals: #('ExampleCat' 'ExampleUnused').
			migration migrate.
			self assert: migration hasProblems not.
			self assert: (self oldVersionsOf: migration) equals: {b}.
			self
				assert: (dictionary at: #ExampleB) category asString
				equals: 'ExampleOther'.
			self assert: (dictionary at: #ExampleY) == y.
			self
				assert: migration logLines asArray
				equals: #('scope: 1 class names from 2 packages' 'rebuilding ExampleB under ExampleA version 2' '1 classes rebuilt, 0 problems, scope: 1 class names from 2 packages').
			migration ]
]

{ #category : #'examples - scope' }
GtGsClassMigrationExamples >> packageScopeUsesTheOwnCategory [
	"A class without a category of its own answers its superclass's category from #category, but it is not in that package, and a rebuild leaves it without one; a Symbol category matches."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a s uncategorized migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					category: 'ExampleCat'
					in: dictionary.
			uncategorized := self
					define: 'ExampleU'
					superclass: a
					in: dictionary.
			s := self
					define: 'ExampleS'
					superclass: a
					category: #ExampleCat
					in: dictionary.
			self assert: uncategorized category asString equals: 'ExampleCat'.
			self assert: uncategorized _classCategory isNil.
			self
				redefine: 'ExampleA'
				category: 'ExampleCat'
				in: dictionary.
			migration := (self migrationFor: dictionary)
					sourcePackages: #('ExampleCat');
					yourself.
			self
				assert: migration scopeNames asSortedCollection asArray
				equals: #(ExampleA ExampleS).
			migration migrate.
			self assert: migration hasProblems not.
			self
				assert: (self oldVersionsOf: migration)
				equals: {s.
						uncategorized}.
			self assert: (dictionary at: #ExampleU) _classCategory isNil.
			self
				assert: (dictionary at: #ExampleS) _classCategory asString
				equals: 'ExampleCat'.
			migration ]
]

{ #category : #'examples - scope' }
GtGsClassMigrationExamples >> packageScopesReplaceTheOthers [
	"Every scope setter replaces the scope that an earlier one gave. A String where a collection of names is expected is rejected and leaves the scope as it was."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary repositories migration rejected |
			dictionary := SymbolDictionary new.
			self
				define: 'ExampleA'
				superclass: Object
				category: 'ExampleCat'
				in: dictionary.
			repositories := Dictionary new
					at: 'example' put: #('ExampleCat');
					yourself.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleB);
					sourcePackages: #('ExampleCat');
					yourself.
			self assert: migration scopeNames asArray equals: #(ExampleA).
			self assert: migration scopeDescription equals: '1 package'.
			self assert: migration scopeObject equals: #('ExampleCat').
			rejected := {[ migration sourcePackages: 'ExampleCat' ].
					[ migration classNames: 'ExampleA' ].
					[ migration
						sourceRepositories: (Dictionary new
								at: 'example' put: 'ExampleCat';
								yourself) ]}
					collect: [ :each | 
						[ each value.
						nil ] on: Error do: [ :ex | ex messageText asString ] ].
			self
				assert: rejected
				equals: #('GtGsClassMigration: sourcePackages: expects a collection of package names, not a String' 'GtGsClassMigration: classNames: expects a collection of class names, not a String' 'GtGsClassMigration: sourceRepositories: expects collections of package names as values, not a String').
			self assert: migration scopeObject equals: #('ExampleCat').
			migration sourceString: 'Object subclass: ''ParsedA'''.
			self assert: migration scopeNames asArray equals: #(ParsedA).
			self assert: migration definitionCount equals: 1.
			migration sourceRepositories: repositories.
			self assert: migration scopeNames asArray equals: #(ExampleA).
			self assert: migration definitionCount isNil.
			self assert: migration scopeDescription equals: '1 repository'.
			self assert: (migration scopeObject at: 'example') equals: #('ExampleCat').
			migration sourceFile: '/nonexistent-GtGsClassMigrationExamples/source.gs'.
			self
				assert: migration scopeObject
				equals: '/nonexistent-GtGsClassMigrationExamples/source.gs'.
			migration classNames: #(ExampleB).
			self assert: migration scopeNames asArray equals: #(ExampleB).
			self assert: migration scopeDescription equals: 'a class name list'.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> rebuiltClassKeepsItsDefinition [
	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c migration newB newC |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					instVarNames: #(value)
					classInstVarNames: #(registry)
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			b category: 'Example-Category'.
			b comment: 'An example class'.
			self compile: 'answer ^ 42' in: b.
			self compile: 'classAnswer ^ 7' in: b class.
			b instVarNamed: #registry put: 7.
			c instVarNamed: #registry put: 8.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration hasProblems not.
			newB := dictionary at: #ExampleB.
			newC := dictionary at: #ExampleC.
			self assert: newB ~~ b.
			self assert: newB classHistory == b classHistory.
			self assert: newB instVarNames asArray equals: #(value).
			self assert: newB allInstVarNames asArray equals: #(added value).
			self assert: newB category asString equals: 'Example-Category'.
			self assert: newB comment asString equals: 'An example class'.
			self assert: newB new answer equals: 42.
			self assert: newB classAnswer equals: 7.
			self assert: (newB instVarNamed: #registry) equals: 7.
			self assert: (newC instVarNamed: #registry) equals: 8.
			self assert: newC new answer equals: 42.
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> redefine: aName category: aString in: aDictionary [
	"Define a new version of the class named aName, with an added instance variable."

	^ (self
		define: aName
		superclass: Object
		instVarNames: #(added)
		in: aDictionary)
		category: aString;
		yourself
]

{ #category : #'examples - scope' }
GtGsClassMigrationExamples >> repositoryScopeUnionsItsPackages [
	"The repositories map to package names, as GtGsClassMigration class>>#packageNamesByRepositoryNamed: answers them in GT; a package named by two repositories counts once. The migration keeps a sorted copy."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b x y z repositories migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					category: 'ExampleCatOne'
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					category: 'ExampleCatOne'
					in: dictionary.
			x := self
					define: 'ExampleX'
					superclass: Object
					category: 'ExampleCatTwo'
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x
					category: 'ExampleCatTwo'
					in: dictionary.
			z := self
					define: 'ExampleZ'
					superclass: Object
					category: 'ExampleCatThree'
					in: dictionary.
			self
				define: 'ExampleW'
				superclass: z
				category: 'ExampleCatThree'
				in: dictionary.
			self
				redefine: 'ExampleA'
				category: 'ExampleCatOne'
				in: dictionary.
			self
				redefine: 'ExampleX'
				category: 'ExampleCatTwo'
				in: dictionary.
			self
				redefine: 'ExampleZ'
				category: 'ExampleCatThree'
				in: dictionary.
			repositories := Dictionary new
					at: 'example-one' put: #('ExampleCatOne');
					at: 'example-two'
						put: (OrderedCollection with: 'ExampleCatTwo' with: #ExampleCatOne);
					yourself.
			migration := (self migrationFor: dictionary)
					sourceRepositories: repositories;
					yourself.
			(repositories at: 'example-two') add: 'ExampleCatThree'.
			migration dryRun.
			self
				assert: migration scopeNames asSortedCollection asArray
				equals: #(ExampleA ExampleB ExampleX ExampleY).
			self assert: migration scopeDescription equals: '2 repositories'.
			self assert: migration scopeObject ~~ repositories.
			self
				assert: (migration scopeObject at: 'example-two')
				equals: #('ExampleCatOne' 'ExampleCatTwo').
			self assert: migration hasProblems not.
			self
				assert: migration classesToRebuild
				equals: {b.
						y}.
			self
				assert: migration logLines first
				equals: 'scope: 4 class names from 2 repositories'.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> runSourceFileScopesTheRun [
	"A source file limits the run to the classes that it defines, as GT_REBUILD_SOURCE does."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b x y migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			x := self
					define: 'ExampleX'
					superclass: Object
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			self
				define: 'ExampleX'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := self migrationFor: dictionary.
			self
				withSourceFile: 'Object subclass: ''ExampleA'''
				do: [ :path | 
					self assert: (migration runSourceFile: path dryRun: false) == migration.
					self assert: migration scopeDescription equals: path.
					self
						assert: migration logLines first
						equals: 'scope: 1 class names (1 definitions) from ' , path ].
			self assert: migration hasFinished.
			self assert: migration isDryRun not.
			self assert: migration hasProblems not.
			self assert: (self oldVersionsOf: migration) equals: {b}.
			self
				assert: (dictionary at: #ExampleB) superclass == (dictionary at: #ExampleA).
			self assert: (dictionary at: #ExampleY) == y.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> runSourceFileWithoutClasses [
	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration |
			migration := self migrationFor: SymbolDictionary new.
			self
				withSourceFile: 'Object new printString'
				do: [ :path | migration runSourceFile: path dryRun: false ].
			self assert: migration hasFinished.
			self assert: migration scopeNames isEmpty.
			self assert: migration definitionCount equals: 0.
			self assert: migration rebuilt isEmpty.
			self assert: migration hasProblems not.
			self assert: migration logLines size equals: 2.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> runWithMissingSourceFileSignals [
	"The run signals before it logs, and the migration still prints and shows the error as a problem."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration path messageText |
			path := '/nonexistent-GtGsClassMigrationExamples/source.gs'.
			migration := self migrationOn: (SymbolList with: SymbolDictionary new).
			messageText := [ migration runSourceFile: path dryRun: false.
				nil ] on: Error do: [ :ex | ex messageText ].
			self
				assert: messageText asString
				equals: 'rebuildStaleSubclasses: cannot open ' , path.
			self assert: migration hasRun.
			self assert: migration hasFinished not.
			self assert: migration logLines isEmpty.
			self
				assert: migration printString
				equals: 'aGtGsClassMigration (' , path , ', migration failed)'.
			self
				assert: (migration viewProblems collect: [ :each | each asString ]) asArray
				equals: {'rebuildStaleSubclasses: cannot open ' , path}.
			self
				assert: (migration analysisItems: [ migration classesToRebuild asArray ]) isEmpty.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> runWithProblemsSignals [
	"The new A defines the instance variable that B defines, so B cannot be rebuilt: the run finishes, then signals."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b migration messageText |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					instVarNames: #(shared)
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(shared)
				in: dictionary.
			migration := self migrationOn: (SymbolList with: dictionary).
			messageText := [ migration runSourceFile: nil dryRun: false.
				nil ] on: Error do: [ :ex | ex messageText ].
			self
				assert: messageText asString
				equals: 'rebuildStaleSubclasses: 2 problems, see log'.
			self assert: migration hasFinished.
			self assert: (dictionary at: #ExampleB) == b.
			self
				assert: migration printString
				equals: 'aGtGsClassMigration (whole symbol list, migrated, 0 rebuilt, 2 problems)'.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> runWithoutSourceFileIsUnscoped [
	"Without a source file the run is unscoped, as with GT_REBUILD_SOURCE unset; this one is a dry run."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationOn: (SymbolList with: dictionary))
					runSourceFile: nil dryRun: true;
					yourself.
			self assert: migration hasFinished.
			self assert: migration isDryRun.
			self assert: migration scopeNames isNil.
			self assert: migration rebuilt isEmpty.
			self assert: (dictionary at: #ExampleB) == b.
			self
				assert: migration logLines asArray
				equals: #('scope: every stale class in the symbol list' 'would rebuild ExampleB under ExampleA' 'dry run, 1 classes would be rebuilt, 0 problems, scope: whole symbol list').
			self
				assert: migration printString
				equals: 'aGtGsClassMigration (whole symbol list, dry run, 1 would be rebuilt, 0 problems)'.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> scopeFromSource [
	"Any [A-Za-z]*[sS]ubclass: 'Name' form defines a class name; a repeated definition counts once as a name."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | source migration |
			source := 'ubclass: ''AtStart''
Object subclass: ''ParsedA''
	instVarNames: #()
(Object indexableSubclass: ''ParsedB'')
Object byteSubclass: ''ParsedC''
Object subclass: ''ParsedA''
Object ubclass: ''NotParsed''
Object subclass: ''''
Object subclass: ''Unterminated'.
			migration := (self migrationFor: SymbolDictionary new)
					sourceString: source;
					dryRun;
					yourself.
			self
				assert: migration scopeNames asSortedCollection asArray
				equals: #(ParsedA ParsedB ParsedC).
			self assert: migration definitionCount equals: 4.
			self assert: migration hasProblems not.
			self assert: migration classesToRebuild isEmpty.
			self
				assert: migration logLines asArray
				equals: #('scope: 3 class names (4 definitions) from a source string' 'dry run, 0 classes would be rebuilt, 0 problems, scope: 3 class names from a source string').
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> scopedChainAndSiblingRebuilt [
	"B and its sibling D are below the old A, C below B: each is rebuilt once, superclasses first."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c d migration newA newB |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			d := self
					define: 'ExampleD'
					superclass: a
					in: dictionary.
			newA := self
					define: 'ExampleA'
					superclass: Object
					instVarNames: #(added)
					in: dictionary.
			migration := (self migrationFor: dictionary)
					classNames: #(ExampleA);
					migrate;
					yourself.
			self assert: migration hasProblems not.
			self assert: migration roots asArray equals: {a}.
			self
				assert: migration classesToRebuild
				equals: {b.
						d.
						c}.
			self
				assert: (self oldVersionsOf: migration)
				equals: {b.
						d.
						c}.
			newB := dictionary at: #ExampleB.
			self assert: newB ~~ b.
			self assert: newB superclass == newA.
			self assert: (dictionary at: #ExampleD) superclass == newA.
			self assert: (dictionary at: #ExampleC) superclass == newB.
			self
				assert: (migration rebuilt collect: [ :each | each value ]) asArray
				equals: {newB.
						dictionary at: #ExampleD.
						dictionary at: #ExampleC}.
			self
				assert: migration logLines asArray
				equals: #('scope: 1 class names from a class name list' 'rebuilding ExampleB under ExampleA version 2' 'rebuilding ExampleD under ExampleA version 2' 'rebuilding ExampleC under ExampleB version 2' '3 classes rebuilt, 0 problems, scope: 1 class names from a class name list').
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> sourceWithoutClassesIsNotAProblem [
	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration |
			migration := (self migrationFor: SymbolDictionary new)
					sourceString: 'Object new printString';
					migrate;
					yourself.
			self assert: migration scopeNames isEmpty.
			self assert: migration definitionCount equals: 0.
			self assert: migration roots isEmpty.
			self assert: migration classesToRebuild isEmpty.
			self assert: migration rebuilt isEmpty.
			self assert: migration hasProblems not.
			migration signalIfProblems.
			self
				assert: migration logLines asArray
				equals: #('scope: no classes defined in a source string, nothing to rebuild' '0 classes rebuilt, 0 problems, scope: 0 class names from a source string').
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> staleClassOutsideTheSymbolListIsAProblem [
	"B is defined in a dictionary outside the symbol list and reachable in it only under another name."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary other a b migration |
			dictionary := SymbolDictionary new.
			other := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: other.
			dictionary at: #ExampleAlias put: b.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationFor: dictionary) classNames: #(ExampleA).
			self assert: migration classesToRebuild isEmpty.
			self
				assert: (migration analysisProblems collect: [ :each | each asString ]) asArray
				equals: #('ExampleB: stale but not in the symbol list').
			self assert: migration problems isEmpty.
			migration migrate.
			self
				assert: (migration problems collect: [ :each | each asString ]) asArray
				equals: #('ExampleB: stale but not in the symbol list').
			self assert: migration rebuilt isEmpty.
			self assert: b classHistory size equals: 1.
			self
				assert: migration logLines asArray
				equals: #('scope: 1 class names from a class name list' 'PROBLEM ExampleB: stale but not in the symbol list' '0 classes rebuilt, 1 problems, scope: 1 class names from a class name list').
			migration ]
]

{ #category : #'examples - scope' }
GtGsClassMigrationExamples >> unknownPackageGivesEmptyScope [
	"As with an empty class name list or a source without classes, nothing is rebuilt and it is not a problem."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					category: 'ExampleCat'
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					category: 'ExampleCat'
					in: dictionary.
			self
				redefine: 'ExampleA'
				category: 'ExampleCat'
				in: dictionary.
			migration := (self migrationFor: dictionary)
					sourcePackages: #('ExampleNoSuchPackage');
					dryRun;
					yourself.
			self assert: migration scopeNames isEmpty.
			self assert: migration classesToRebuild isEmpty.
			self assert: migration hasProblems not.
			self assert: (dictionary at: #ExampleB) == b.
			self
				assert: migration logLines asArray
				equals: #('scope: no classes in 1 package, nothing to rebuild' 'dry run, 0 classes would be rebuilt, 0 problems, scope: 0 class names from 1 package').
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> unrunMigrationShowsClassesToRebuild [
	"The analysis of an unrun migration has no side effects; a run analyzes afresh and logs the scope."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b c d migration cache messageText |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			c := self
					define: 'ExampleC'
					superclass: b
					in: dictionary.
			d := self
					define: 'ExampleD'
					superclass: a
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			cache := SessionTemps current at: #GtGs_ClassOrganizer_Cache otherwise: nil.
			migration := (self migrationFor: dictionary) classNames: #(ExampleA).
			self assert: migration roots asArray equals: {a}.
			self
				assert: migration classesToRebuild
				equals: {b.
						d.
						c}.
			self assert: migration analysisProblems isEmpty.
			self assert: migration hasRun not.
			self assert: migration isDryRun not.
			self assert: migration logLines isEmpty.
			self assert: migration problems isEmpty.
			self assert: migration rebuilt isEmpty.
			self assert: migration rebuiltCount equals: 0.
			self assert: b classHistory size equals: 1.
			self
				assert: (SessionTemps current at: #GtGs_ClassOrganizer_Cache otherwise: nil) == cache.
			migration migrate.
			self assert: migration hasRun.
			self
				assert: migration logLines first
				equals: 'scope: 1 class names from a class name list'.
			self
				assert: migration classesToRebuild
				equals: {b.
						d.
						c}.
			self
				assert: (self oldVersionsOf: migration)
				equals: {b.
						d.
						c}.
			self assert: migration hasProblems not.
			messageText := [ migration dryRun.
				nil ] on: Error do: [ :ex | ex messageText ].
			self
				assert: messageText asString
				equals: 'GtGsClassMigration: a migration runs only once'.
			migration ]
]

{ #category : #'examples - running' }
GtGsClassMigrationExamples >> unrunMigrationWithMissingSourceFile [
	"Printing does not read the source file, and the analysis error shows as a problem."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | migration path |
			path := '/nonexistent-GtGsClassMigrationExamples/source.gs'.
			migration := (self migrationOn: (SymbolList with: SymbolDictionary new))
					sourceFile: path;
					yourself.
			self
				assert: migration printString
				equals: 'aGtGsClassMigration (' , path , ', unrun)'.
			self
				assert: (migration viewProblems collect: [ :each | each asString ]) asArray
				equals: {'rebuildStaleSubclasses: cannot open ' , path}.
			self assert: (migration analysisItems: [ migration roots asArray ]) isEmpty.
			self assert: migration hasRun not.
			migration ]
]

{ #category : #examples }
GtGsClassMigrationExamples >> unscopedRebuildsEveryStaleClass [
	"Without a scope every stale class in the symbol list is rebuilt, so the symbol list holds only the example dictionary: stale classes in Globals must not be touched."

	<gtExample>
	<return: #GtGsClassMigration>
	^ self
		inStone: [ | dictionary a b x y migration |
			dictionary := SymbolDictionary new.
			a := self
					define: 'ExampleA'
					superclass: Object
					in: dictionary.
			b := self
					define: 'ExampleB'
					superclass: a
					in: dictionary.
			x := self
					define: 'ExampleX'
					superclass: Object
					in: dictionary.
			y := self
					define: 'ExampleY'
					superclass: x
					in: dictionary.
			self
				define: 'ExampleA'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			self
				define: 'ExampleX'
				superclass: Object
				instVarNames: #(added)
				in: dictionary.
			migration := (self migrationOn: (SymbolList with: dictionary))
					migrate;
					yourself.
			self assert: migration hasProblems not.
			self assert: migration scopeNames isNil.
			self
				assert: migration roots asArray
				equals: {a.
						x}.
			self
				assert: (self oldVersionsOf: migration)
				equals: {b.
						y}.
			self
				assert: (dictionary at: #ExampleB) superclass == (dictionary at: #ExampleA).
			self
				assert: (dictionary at: #ExampleY) superclass == (dictionary at: #ExampleX).
			self
				assert: migration logLines asArray
				equals: #('scope: every stale class in the symbol list' 'rebuilding ExampleB under ExampleA version 2' 'rebuilding ExampleY under ExampleX version 2' '2 classes rebuilt, 0 problems, scope: whole symbol list').
			migration ]
]

{ #category : #private }
GtGsClassMigrationExamples >> withSourceFile: aString do: aBlock [
	"Write aString to a new file on the gem's host, evaluate aBlock with its path, then remove the file."

	| path file |
	path := ((System gemEnvironmentVariable: 'TMPDIR') ifNil: [ '/tmp' ])
			, '/GtGsClassMigrationExamples-' , Object new asOop printString , '.gs'.
	file := GsFile openWriteOnServer: path.
	file ifNil: [ Error signal: 'cannot write ' , path ].
	[ file nextPutAll: aString ] ensure: [ file close ].
	^ [ aBlock value: path ] ensure: [ GsFile removeServerFile: path ]
]
