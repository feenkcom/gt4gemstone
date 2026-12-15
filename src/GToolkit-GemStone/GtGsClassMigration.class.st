"
I rebuild the subclasses that still inherit from an old version of a class, in the stone only.

Redefining a GemStone class creates a new class version, and its existing subclasses stay attached to the old version. I walk a single ClassOrganizer hierarchy of my symbol list from the old versions and collect every current class below them (see #classesToRebuild), then rebuild each once, superclasses first, under the current version of its superclass (see #migrate). Each rebuilt class keeps its name, dictionary, own instance, class and class-instance variables, pools, options, category, comment and invariance; its methods are recompiled from the previous version and its class-instance variable values are copied. Traits are not carried over and instances are NOT migrated. I do not commit.

My symbol list (#symbolList:, by default the session's) decides which classes are found and the dictionary that each rebuilt class is defined in. The methods of a rebuilt class are always compiled against System myUserProfile symbolList (by #_compileMethodsFromPreviousClassVersionWithFailedDictionary:), whatever my symbol list. A class reachable only through dictionaries outside my symbol list is neither rebuilt nor reported.

Without a scope, every stale class in my symbol list is rebuilt. A scope limits the rebuild to the classes below an old version of a named class. The names come from #classNames:, #sourceString: or #sourceFile: (the classes that a .gs file defines), #sourcePackages: or #sourceRepositories:. The last scope given replaces the others.

The stone has no package registry, so a package scope holds the classes in my symbol list whose own category equals one of the package names; 'A' does not include a class of 'A-B', a class without a category of its own is in no package, and extension methods do not count. This assumes that exported classes carry their untagged package name as category, as both Rowan and GtGemStoneTopazExporter exports do today; a class with a tagged category such as 'Pkg-Tag' would not match 'Pkg'. #sourceRepositories: takes a Dictionary of repository name -> package names, because the stone cannot resolve repositories: in GT, #packageNamesByRepositoryNamed: answers it from Iceberg and #migrationForRepositoriesNamed:inSession: hands it to a stone.

The analysis (#scopeNames, #roots, #classesToRebuild, #analysisProblems) is computed lazily and has no side effects, so an unrun migration shows what would be rebuilt. Once computed, the analysis of an unrun migration is kept, so classes redefined after that are not reflected until a run or #resetAnalysis. #dryRun only logs what #migrate would rebuild. Either runs once, analyzes afresh from a new ClassOrganizer, and removes the session's ClassOrganizer cache (#GtGs_ClassOrganizer_Cache) at the start and at the end so that it is recreated with the new class versions. The problems of a run (classes that could not be rebuilt, methods that failed to compile) are logged, and #signalIfProblems signals an Error for them.

#runFromEnvironment runs me as scripts/release/rebuildStaleSubclasses.topaz is configured, through #runSourceFile:dryRun:. I use base GemStone and gt4gemstone.gs (Object>>#instVarNamed: and #instVarNamed:put:), not GT.gs.
"
Class {
	#name : #GtGsClassMigration,
	#superclass : #Object,
	#instVars : [
		'symbolList',
		'sourcePath',
		'sourceString',
		'classNameScope',
		'packageNameScope',
		'repositoryScope',
		'scopeNames',
		'scopeDescription',
		'definitionCount',
		'logBlock',
		'logLines',
		'organizer',
		'hierarchy',
		'depths',
		'roots',
		'classesToRebuild',
		'analysisProblems',
		'problems',
		'failures',
		'rebuilt',
		'isDryRun',
		'hasRun',
		'finishedRebuiltCount',
		'finishedProblemCount'
	],
	#category : #'GToolkit-GemStone'
}

{ #category : #running }
GtGsClassMigration class >> runFromEnvironment [
	"Run as scripts/release/rebuildStaleSubclasses.topaz is configured, from the gem's environment: GT_REBUILD_SOURCE names a .gs file that limits the scope (unset or empty: unscoped), GT_REBUILD_DRY_RUN=true only reports. Signal an Error if there are problems."

	| sourcePath |
	sourcePath := System gemEnvironmentVariable: 'GT_REBUILD_SOURCE'.
	(sourcePath notNil and: [ sourcePath isEmpty ]) ifTrue: [ sourcePath := nil ].
	^ self
		runSourceFile: sourcePath
		dryRun: (System gemEnvironmentVariable: 'GT_REBUILD_DRY_RUN') = 'true'
]

{ #category : #running }
GtGsClassMigration class >> runSourceFile: aPathStringOrNil dryRun: aBoolean [
	"Run a new migration of the session's symbol list, scoped by the .gs file at aPathStringOrNil, or unscoped if it is nil, and signal an Error if there are problems."

	^ self new runSourceFile: aPathStringOrNil dryRun: aBoolean
]

{ #category : #'private - views' }
GtGsClassMigration >> analysisItems: aBlock [
	"Answer no items if the analysis signals an Error, such as for an unreadable source file: the Problems view shows the error."

	^ aBlock on: Error do: [ :error | #() ]
]

{ #category : #accessing }
GtGsClassMigration >> analysisProblems [
	"Answer the problems found while collecting the classes to rebuild. A run adds them to its problems."

	classesToRebuild ifNil: [ self classesToRebuild ].
	^ analysisProblems
]

{ #category : #'private - running' }
GtGsClassMigration >> beginRun: aBoolean [
	self hasRun
		ifTrue: [ Error signal: 'GtGsClassMigration: a migration runs only once' ].
	hasRun := true.
	isDryRun := aBoolean
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> checkNothingLeftStale [
	self classesToRebuild
		do: [ :each | 
			| current |
			current := each classHistory last.
			current superclass classHistory last ~~ current superclass
				ifTrue: [ self problems add: each name , ': still stale after the rebuild' ] ]
]

{ #category : #'private - collecting' }
GtGsClassMigration >> childrenOf: aClass [
	^ self
		sortByName: ((self hierarchy at: aClass otherwise: #())
				select: [ :each | each isBehavior and: [ each isMeta not ] ])
]

{ #category : #accessing }
GtGsClassMigration >> classNames: aCollection [
	self
		signalIfString: aCollection
		in: 'classNames:'
		expecting: 'a collection of class names'.
	self clearScope.
	classNameScope := IdentitySet
			withAll: (aCollection collect: [ :each | each asSymbol ]).
	scopeDescription := 'a class name list'.
	self resetAnalysis
]

{ #category : #'private - scope' }
GtGsClassMigration >> classNamesInPackages: aCollection [
	"Answer the names of the classes in my symbol list whose own category equals one of the package names: 'A' does not include a class of 'A-B'. #category would answer the superclass's category for a class without one. Extension methods do not put a class in a package."

	| packageNames found |
	packageNames := Set withAll: (aCollection collect: [ :each | each asString ]).
	found := IdentitySet new.
	self symbolList
		do: [ :dictionary | 
			dictionary
				do: [ :each | 
					(each isBehavior
						and: [ each isMeta not
								and: [ each _classCategory notNil
										and: [ packageNames includes: each _classCategory asString ] ] ])
						ifTrue: [ found add: each name ] ] ].
	^ found
]

{ #category : #accessing }
GtGsClassMigration >> classesToRebuild [
	"Answer the stale classes in the order in which they are rebuilt, superclasses first."

	^ classesToRebuild ifNil: [ classesToRebuild := self computeClassesToRebuild ]
]

{ #category : #'private - collecting' }
GtGsClassMigration >> clearClassOrganizerCache [
	SessionTemps current removeKey: #GtGs_ClassOrganizer_Cache ifAbsent: [  ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> clearScope [
	classNameScope := nil.
	packageNameScope := nil.
	repositoryScope := nil.
	sourceString := nil.
	sourcePath := nil
]

{ #category : #'private - collecting' }
GtGsClassMigration >> collectRoots [
	| found |
	found := OrderedCollection new.
	self hasEmptyScope ifTrue: [ ^ found ].
	self hierarchy
		keysDo: [ :each | (self isRoot: each) ifTrue: [ found add: each ] ].
	^ (self sortByName: found) asOrderedCollection
]

{ #category : #'private - collecting' }
GtGsClassMigration >> collectStaleClasses [
	"Answer every current class below the roots, whose superclass is an old version or a class that is rebuilt."

	| queue visited collected |
	collected := OrderedCollection new.
	queue := OrderedCollection withAll: self roots.
	visited := IdentitySet withAll: self roots.
	[ queue notEmpty ]
		whileTrue: [ (self childrenOf: queue removeFirst)
				do: [ :each | 
					(visited includes: each)
						ifFalse: [ visited add: each.
							queue add: each.
							each classHistory last == each
								ifTrue: [ (self dictionaryOf: each)
										ifNil: [ analysisProblems add: each name , ': stale but not in the symbol list' ]
										ifNotNil: [ :dictionary | collected add: each ] ] ] ] ].
	^ collected
]

{ #category : #'private - views' }
GtGsClassMigration >> compileFailureRows [
	"Answer rows of class name, selector and source."

	| rows |
	rows := OrderedCollection new.
	(self failures keys asSortedCollection: [ :a :b | a <= b ])
		do: [ :className | 
			(self failures at: className)
				do: [ :each | 
					rows
						add: {className asString.
								each key asString.
								each value} ] ].
	^ rows asArray
]

{ #category : #'private - collecting' }
GtGsClassMigration >> computeClassesToRebuild [
	analysisProblems := OrderedCollection new.
	^ self sortForRebuild: self collectStaleClasses
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> copyClassInstanceVariablesFrom: oldClass to: newClass [
	"Copy the own and inherited class-instance variable values, skipping the slots that every class object has (format, method dictionaries, ...)."

	| builtInClassSlots newClassSlots |
	builtInClassSlots := Object class allInstVarNames.
	newClassSlots := newClass class allInstVarNames.
	oldClass class allInstVarNames
		do: [ :each | 
			((builtInClassSlots includes: each) not and: [ newClassSlots includes: each ])
				ifTrue: [ newClass instVarNamed: each put: (oldClass instVarNamed: each) ] ]
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> copyDetailsFrom: oldClass to: newClass [
	"Copy only a category of the class's own: #category would answer its superclass's."

	oldClass _classCategory ifNotNil: [ :category | newClass category: category ].
	(oldClass _extraDictAt: #comment)
		ifNotNil: [ :comment | newClass comment: comment ].
	newClass
		_compileMethodsFromPreviousClassVersionWithFailedDictionary: self failures.
	newClass class
		_compileMethodsFromPreviousClassVersionWithFailedDictionary: self failures.
	self copyClassInstanceVariablesFrom: oldClass to: newClass.
	oldClass isInvariant ifTrue: [ newClass immediateInvariant ]
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> defineNewVersionOf: oldClass under: superclass [
	| name dictionary options |
	name := oldClass name asString.
	dictionary := self dictionaryOf: oldClass.
	options := oldClass _optionsArrayForDefinition.
	oldClass isBytes
		ifTrue: [ ^ superclass
				byteSubclass: name
				classVars: oldClass classVarNames
				classInstVars: oldClass class instVarNames
				poolDictionaries: oldClass sharedPools
				inDictionary: dictionary
				options: options ].
	(oldClass isIndexable and: [ superclass isIndexable not ])
		ifTrue: [ ^ superclass
				indexableSubclass: name
				instVarNames: oldClass instVarNames
				classVars: oldClass classVarNames
				classInstVars: oldClass class instVarNames
				poolDictionaries: oldClass sharedPools
				inDictionary: dictionary
				options: options ].
	^ superclass
		subclass: name
		instVarNames: oldClass instVarNames
		classVars: oldClass classVarNames
		classInstVars: oldClass class instVarNames
		poolDictionaries: oldClass sharedPools
		inDictionary: dictionary
		options: options
]

{ #category : #accessing }
GtGsClassMigration >> definitionCount [
	"Answer the number of class definitions found in the source, or nil without a source."

	^ definitionCount
]

{ #category : #'private - collecting' }
GtGsClassMigration >> depthOf: aClass [
	"Answer the depth in the final hierarchy, following current superclass versions, so that a class that moved to another superclass is still ordered after it."

	depths ifNil: [ depths := IdentityDictionary new ].
	^ depths
		at: aClass
		ifAbsent: [ | superclass depth |
			superclass := aClass superclass.
			depth := superclass isNil
					ifTrue: [ 0 ]
					ifFalse: [ 1 + (self depthOf: superclass classHistory last) ].
			depths at: aClass put: depth.
			depth ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> describeCount: anInteger singular: aSingularString plural: aPluralString [
	^ anInteger printString , ' '
		, (anInteger = 1 ifTrue: [ aSingularString ] ifFalse: [ aPluralString ])
]

{ #category : #'private - views' }
GtGsClassMigration >> dictionaryNameOf: aClass [
	^ (self dictionaryOf: aClass)
		ifNil: [ '(not in the symbol list)' ]
		ifNotNil: [ :dictionary | dictionary name ifNil: [ '(unnamed)' ] ifNotNil: [ :name | name asString ] ]
]

{ #category : #'private - collecting' }
GtGsClassMigration >> dictionaryOf: aClass [
	^ self symbolList
		detect: [ :dictionary | (dictionary at: aClass name otherwise: nil) == aClass ]
		ifNone: [ nil ]
]

{ #category : #running }
GtGsClassMigration >> dryRun [
	"Log what migrate would rebuild, without changing any class."

	self run: true
]

{ #category : #accessing }
GtGsClassMigration >> failures [
	"Answer the methods that failed to compile: class name -> Array of (selector -> source)."

	^ failures ifNil: [ failures := SymbolKeyValueDictionary new ]
]

{ #category : #'private - running' }
GtGsClassMigration >> finishRun [
	self recordCompileFailures.
	self problems do: [ :each | self log: 'PROBLEM ' , each ].
	self log: self summary.
	finishedRebuiltCount := self rebuiltCount.
	finishedProblemCount := self problems size
]

{ #category : #views }
GtGsClassMigration >> gtViewClassesToRebuildFor: aView [
	<gtView>
	self gtDo: [ ^ aView empty ] gemstoneDo: [  ].
	^ aView columnedList
		title: self planTitle;
		priority: 1;
		items: [ self analysisItems: [ self classesToRebuild asArray ] ];
		column: 'Class' text: [ :each | each name asString ];
		column: 'Dictionary'
			text: [ :each | self dictionaryNameOf: each classHistory last ];
		column: 'Stale superclass'
			text: [ :each | self versionDescriptionOf: each superclass ];
		column: 'New superclass'
			text: [ :each | self versionDescriptionOf: (self newSuperclassOf: each) ];
		column: 'Depth'
			text: [ :each | (self depthOf: each) printString ]
			width: 60
]

{ #category : #views }
GtGsClassMigration >> gtViewCompileFailuresFor: aView [
	<gtView>
	(failures isNil or: [ failures isEmpty ]) ifTrue: [ ^ aView empty ].
	^ aView columnedList
		title: 'Compile failures';
		priority: 4;
		items: [ self compileFailureRows ];
		column: 'Class' text: [ :each | each first ];
		column: 'Selector' text: [ :each | each second ];
		send: [ :each | each third ]
]

{ #category : #views }
GtGsClassMigration >> gtViewLogFor: aView [
	<gtView>
	self logLines isEmpty ifTrue: [ ^ aView empty ].
	^ aView list
		title: 'Log';
		priority: 7;
		items: [ self logLines asArray ];
		itemText: [ :each | each ]
]

{ #category : #views }
GtGsClassMigration >> gtViewProblemsFor: aView [
	<gtView>
	self gtDo: [ ^ aView empty ] gemstoneDo: [  ].
	^ aView list
		title: (self hasRun ifTrue: [ 'Problems' ] ifFalse: [ 'Analysis problems' ]);
		priority: 3;
		items: [ | found |
			found := self viewProblems.
			found isEmpty ifTrue: [ #('No problems') ] ifFalse: [ found asArray ] ];
		itemText: [ :each | each asString ]
]

{ #category : #views }
GtGsClassMigration >> gtViewRebuiltFor: aView [
	<gtView>
	self rebuilt isEmpty ifTrue: [ ^ aView empty ].
	^ aView columnedList
		title: 'Rebuilt';
		priority: 0;
		items: [ self rebuilt asArray ];
		column: 'Old version' text: [ :each | self versionDescriptionOf: each key ];
		column: 'New version' text: [ :each | self versionDescriptionOf: each value ];
		column: 'New superclass'
			text: [ :each | self versionDescriptionOf: each value superclass ];
		send: [ :each | each value ]
]

{ #category : #views }
GtGsClassMigration >> gtViewRootsFor: aView [
	<gtView>
	self gtDo: [ ^ aView empty ] gemstoneDo: [  ].
	^ aView columnedList
		title: 'Roots';
		priority: 6;
		items: [ self analysisItems: [ self roots asArray ] ];
		column: 'Old version' text: [ :each | self versionDescriptionOf: each ];
		column: 'Current version'
			text: [ :each | self versionDescriptionOf: each classHistory last ];
		column: 'Direct subclasses'
			text: [ :each | (self childrenOf: each) size printString ]
			width: 120
]

{ #category : #views }
GtGsClassMigration >> gtViewScopeFor: aView [
	<gtView>
	self gtDo: [ ^ aView empty ] gemstoneDo: [  ].
	^ aView columnedList
		title: 'Scope';
		priority: 5;
		items: [ self analysisItems: [ self scopeRows ] ];
		column: 'Name'
			text: [ :each | each first ]
			width: 200;
		column: 'Value' text: [ :each | each second ];
		send: [ :each | each third ]
]

{ #category : #testing }
GtGsClassMigration >> hasEmptyScope [
	^ self scopeNames notNil and: [ self scopeNames isEmpty ]
]

{ #category : #testing }
GtGsClassMigration >> hasFinished [
	"A run that signals an Error, such as for an unreadable source file, has run but not finished."

	^ finishedProblemCount notNil
]

{ #category : #testing }
GtGsClassMigration >> hasProblems [
	^ self problems notEmpty
]

{ #category : #testing }
GtGsClassMigration >> hasRun [
	^ hasRun == true
]

{ #category : #accessing }
GtGsClassMigration >> hierarchy [
	"Also holds the old superclass versions that still have subclasses."

	^ hierarchy ifNil: [ hierarchy := self organizer hierarchy ]
]

{ #category : #testing }
GtGsClassMigration >> isDryRun [
	^ isDryRun == true
]

{ #category : #'private - collecting' }
GtGsClassMigration >> isRoot: anObject [
	^ anObject isBehavior
		and: [ anObject isMeta not
				and: [ anObject classHistory last ~~ anObject
						and: [ self scopeNames isNil or: [ self scopeNames includes: anObject name ] ] ] ]
]

{ #category : #'private - logging' }
GtGsClassMigration >> log: aString [
	self logLines add: aString.
	self logBlock value: aString
]

{ #category : #accessing }
GtGsClassMigration >> logBlock [
	^ logBlock
		ifNil: [ logBlock := [ :aString | GsFile gciLogServer: self logPrefix , aString ] ]
]

{ #category : #accessing }
GtGsClassMigration >> logBlock: aOneArgumentBlock [
	logBlock := aOneArgumentBlock
]

{ #category : #accessing }
GtGsClassMigration >> logLines [
	^ logLines ifNil: [ logLines := OrderedCollection new ]
]

{ #category : #accessing }
GtGsClassMigration >> logPrefix [
	^ '[rebuildStaleSubclasses] '
]

{ #category : #'private - running' }
GtGsClassMigration >> logRebuildPlan [
	self classesToRebuild
		do: [ :each | 
			self
				log: 'would rebuild ' , each name , ' under ' , (self newSuperclassOf: each) name ]
]

{ #category : #'private - logging' }
GtGsClassMigration >> logScope [
	self scopeNames
		ifNil: [ ^ self log: 'scope: every stale class in the symbol list' ].
	self scopeNames isEmpty
		ifTrue: [ ^ self
				log: ((packageNameScope notNil or: [ repositoryScope notNil ])
						ifTrue: [ 'scope: no classes in ' ]
						ifFalse: [ definitionCount
								ifNil: [ 'scope: no class names in ' ]
								ifNotNil: [ 'scope: no classes defined in ' ] ]) , scopeDescription
						, ', nothing to rebuild' ].
	self
		log: 'scope: ' , self scopeNameCount
				, (definitionCount
						ifNil: [ '' ]
						ifNotNil: [ ' (' , definitionCount printString , ' definitions)' ])
				, ' from ' , scopeDescription
]

{ #category : #running }
GtGsClassMigration >> migrate [
	self run: false
]

{ #category : #accessing }
GtGsClassMigration >> newSuperclassOf: aClass [
	^ aClass superclass classHistory last
]

{ #category : #accessing }
GtGsClassMigration >> organizer [
	"Built for my symbol list, as ClassOrganizer new does for the session's, not taken from the session cache, which may predate the class definitions."

	^ organizer
		ifNil: [ organizer := ClassOrganizer
					_newWithRoot: Object
					symbolList: self symbolList
					env: 0 ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> parseSource: aString [
	"Collect the names of the classes that aString defines, the equivalent of the regex [A-Za-z]*[sS]ubclass: '([^']+)'. A hit inside method source only widens the scope."

	| pattern index |
	scopeNames := IdentitySet new.
	definitionCount := 0.
	pattern := 'ubclass: '''.
	index := aString findString: pattern startingAt: 1.
	[ index > 0 ]
		whileTrue: [ | start end |
			start := index + pattern size.
			(index > 1
				and: [ ((aString at: index - 1) == $s or: [ (aString at: index - 1) == $S ])
						and: [ (end := aString indexOf: $' startingAt: start) > start ] ])
				ifTrue: [ definitionCount := definitionCount + 1.
					scopeNames add: (aString copyFrom: start to: end - 1) asSymbol ].
			index := aString findString: pattern startingAt: start ]
]

{ #category : #'private - views' }
GtGsClassMigration >> planTitle [
	self hasRun ifFalse: [ ^ 'To rebuild' ].
	^ self isDryRun ifTrue: [ 'Would rebuild' ] ifFalse: [ 'Rebuild plan' ]
]

{ #category : #printing }
GtGsClassMigration >> printOn: aStream [
	super printOn: aStream.
	aStream
		nextPutAll: ' (';
		nextPutAll: (scopeDescription ifNil: [ 'whole symbol list' ]);
		nextPutAll: ', ';
		nextPutAll: self stateDescription;
		nextPut: $)
]

{ #category : #accessing }
GtGsClassMigration >> problems [
	^ problems ifNil: [ problems := OrderedCollection new ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> readSourceFile [
	| file source |
	file := GsFile openReadOnServer: sourcePath.
	file
		ifNil: [ Error signal: 'rebuildStaleSubclasses: cannot open ' , sourcePath ].
	[ source := file contents ] ensure: [ file close ].
	source
		ifNil: [ Error signal: 'rebuildStaleSubclasses: cannot read ' , sourcePath ].
	^ source
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> rebuild: oldClass [
	| superclass newClass |
	superclass := self newSuperclassOf: oldClass.
	newClass := self defineNewVersionOf: oldClass under: superclass.
	newClass == oldClass
		ifTrue: [ self problems
				add: oldClass name asString , ': redefinition answered the existing class'.
			^ newClass ].
	self copyDetailsFrom: oldClass to: newClass.
	newClass superclass == superclass
		ifFalse: [ self problems
				add: oldClass name asString , ': new version has the wrong superclass' ].
	self rebuilt add: oldClass -> newClass.
	^ newClass
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> rebuildAll [
	self classesToRebuild
		do: [ :each | self rebuildUnlessSuperclassUnchanged: each ].
	self checkNothingLeftStale
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> rebuildUnlessSuperclassUnchanged: aClass [
	"aClass is still under the current version of its superclass only when an ancestor could not be rebuilt (a problem)."

	| superclass |
	superclass := self newSuperclassOf: aClass.
	aClass superclass == superclass
		ifTrue: [ ^ self
				log: 'not rebuilding ' , aClass name , ': ' , superclass name , ' was not rebuilt' ].
	self
		log: 'rebuilding ' , aClass name , ' under ' , superclass name , ' version '
				, superclass classHistory size printString.
	[ self rebuild: aClass ]
		on: Error
		do: [ :ex | 
			self problems
				add: aClass name
						, (aClass classHistory last ~~ aClass
								ifTrue: [ ': rebuild failed after creating the new version: ' ]
								ifFalse: [ ': ' ]) , ex messageText asString ]
]

{ #category : #accessing }
GtGsClassMigration >> rebuilt [
	"Answer the rebuilt classes as old version -> new version, in rebuild order."

	^ rebuilt ifNil: [ rebuilt := OrderedCollection new ]
]

{ #category : #accessing }
GtGsClassMigration >> rebuiltCount [
	^ self isDryRun
		ifTrue: [ self classesToRebuild size ]
		ifFalse: [ self rebuilt size ]
]

{ #category : #'private - rebuilding' }
GtGsClassMigration >> recordCompileFailures [
	self failures
		keysAndValuesDo: [ :className :associations | 
			associations
				do: [ :each | self problems add: className , '>>' , each key , ' failed to compile' ] ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> repositoryPackageNames [
	| names |
	names := Set new.
	repositoryScope
		do: [ :each | each do: [ :packageName | names add: packageName asString ] ].
	^ names
]

{ #category : #analysis }
GtGsClassMigration >> resetAnalysis [
	scopeNames := nil.
	definitionCount := nil.
	organizer := nil.
	hierarchy := nil.
	depths := nil.
	roots := nil.
	classesToRebuild := nil.
	analysisProblems := nil
]

{ #category : #accessing }
GtGsClassMigration >> roots [
	"Answer the old class versions in scope that still have subclasses, by name."

	^ roots ifNil: [ roots := self collectRoots ]
]

{ #category : #'private - running' }
GtGsClassMigration >> run: aBoolean [
	"Analyze afresh, from a new ClassOrganizer, and remove the session's ClassOrganizer cache before and after, so that it is recreated with the new class versions."

	self beginRun: aBoolean.
	[ self clearClassOrganizerCache.
	self resetAnalysis.
	self logScope.
	self problems addAll: self analysisProblems.
	aBoolean ifTrue: [ self logRebuildPlan ] ifFalse: [ self rebuildAll ] ]
		ensure: [ self clearClassOrganizerCache ].
	self finishRun
]

{ #category : #running }
GtGsClassMigration >> runSourceFile: aPathStringOrNil dryRun: aBoolean [
	"Run scoped by the .gs file at aPathStringOrNil, or unscoped if it is nil, and signal an Error if there are problems."

	aPathStringOrNil ifNotNil: [ self sourceFile: aPathStringOrNil ].
	aBoolean ifTrue: [ self dryRun ] ifFalse: [ self migrate ].
	self signalIfProblems
]

{ #category : #accessing }
GtGsClassMigration >> scopeDescription [
	^ scopeDescription
]

{ #category : #'private - logging' }
GtGsClassMigration >> scopeNameCount [
	^ self scopeNames size printString , ' class names'
]

{ #category : #accessing }
GtGsClassMigration >> scopeNames [
	"Answer the names of the classes whose old versions bound the rebuild, or nil for the whole symbol list."

	scopeNames ifNotNil: [ ^ scopeNames ].
	classNameScope ifNotNil: [ ^ scopeNames := classNameScope copy ].
	packageNameScope
		ifNotNil: [ ^ scopeNames := self classNamesInPackages: packageNameScope ].
	repositoryScope
		ifNotNil: [ ^ scopeNames := self classNamesInPackages: self repositoryPackageNames ].
	sourceString
		ifNotNil: [ self parseSource: sourceString.
			^ scopeNames ].
	sourcePath
		ifNotNil: [ self parseSource: self readSourceFile.
			^ scopeNames ].
	^ nil
]

{ #category : #'private - views' }
GtGsClassMigration >> scopeObject [
	^ {sourceString.
		classNameScope.
		packageNameScope.
		repositoryScope.
		sourcePath} detect: [ :each | each notNil ] ifNone: [ nil ]
]

{ #category : #'private - views' }
GtGsClassMigration >> scopeRows [
	"Answer rows of label, text and the object to inspect."

	| rows |
	self scopeNames
		ifNil: [ ^ {{'Scope'.
					'every stale class in the symbol list'.
					self symbolList}} ].
	rows := OrderedCollection new.
	rows
		add: {'Scope'.
				scopeDescription.
				self scopeObject}.
	definitionCount
		ifNotNil: [ rows
				add: {'Definitions'.
						definitionCount printString.
						definitionCount} ].
	(self scopeNames asSortedCollection: [ :a :b | a <= b ])
		do: [ :each | 
			rows
				add: {each asString.
						self scopeStatusOf: each.
						(self symbolList objectNamed: each) ifNil: [ each ]} ].
	^ rows asArray
]

{ #category : #'private - views' }
GtGsClassMigration >> scopeStatusOf: aName [
	| object |
	object := self symbolList objectNamed: aName.
	object ifNil: [ ^ 'not in the symbol list' ].
	object isBehavior ifFalse: [ ^ 'not a class' ].
	^ (self roots detect: [ :each | each name = aName ] ifNone: [ nil ]) isNil
		ifTrue: [ 'current, nothing stale below' ]
		ifFalse: [ 'root (old version with stale subclasses below)' ]
]

{ #category : #running }
GtGsClassMigration >> signalIfProblems [
	self hasProblems
		ifTrue: [ Error
				signal: 'rebuildStaleSubclasses: ' , self problems size printString
						, ' problems, see log' ]
]

{ #category : #'private - scope' }
GtGsClassMigration >> signalIfString: anObject in: aSelectorString expecting: aDescriptionString [
	anObject isString
		ifTrue: [ Error
				signal: 'GtGsClassMigration: ' , aSelectorString , ' expects ' , aDescriptionString
						, ', not a String' ]
]

{ #category : #'private - collecting' }
GtGsClassMigration >> sortByName: aCollection [
	^ aCollection asSortedCollection: [ :a :b | a name <= b name ]
]

{ #category : #'private - collecting' }
GtGsClassMigration >> sortForRebuild: aCollection [
	^ (aCollection
		asSortedCollection: [ :a :b | 
			| depthA depthB |
			depthA := self depthOf: a.
			depthB := self depthOf: b.
			depthA < depthB or: [ depthA = depthB and: [ a name <= b name ] ] ]) asArray
]

{ #category : #'private - scope' }
GtGsClassMigration >> sortedNames: aCollection [
	^ ((aCollection collect: [ :each | each asString ]) asSet
		asSortedCollection: [ :a :b | a <= b ]) asArray
]

{ #category : #accessing }
GtGsClassMigration >> sourceFile: aPathString [
	"The gem opens the file, so a relative path resolves against the gem's working directory."

	self clearScope.
	sourcePath := aPathString.
	scopeDescription := aPathString.
	self resetAnalysis
]

{ #category : #accessing }
GtGsClassMigration >> sourcePackages: aCollection [
	"Scope by the classes of the packages named in aCollection. The stone has no package registry: a class belongs to the package that its own category names."

	self
		signalIfString: aCollection
		in: 'sourcePackages:'
		expecting: 'a collection of package names'.
	self clearScope.
	packageNameScope := self sortedNames: aCollection.
	scopeDescription := self
			describeCount: packageNameScope size
			singular: 'package'
			plural: 'packages'.
	self resetAnalysis
]

{ #category : #accessing }
GtGsClassMigration >> sourcePath [
	^ sourcePath
]

{ #category : #accessing }
GtGsClassMigration >> sourceRepositories: aDictionary [
	"Scope by the classes of the packages of repositories: aDictionary maps each repository name to its package names. The stone cannot resolve repositories; in GT, #packageNamesByRepositoryNamed: answers such a dictionary."

	| repositories |
	repositories := Dictionary new.
	aDictionary
		keysAndValuesDo: [ :name :packageNames | 
			self
				signalIfString: packageNames
				in: 'sourceRepositories:'
				expecting: 'collections of package names as values'.
			repositories at: name asString put: (self sortedNames: packageNames) ].
	self clearScope.
	repositoryScope := repositories.
	scopeDescription := self
			describeCount: repositories size
			singular: 'repository'
			plural: 'repositories'.
	self resetAnalysis
]

{ #category : #accessing }
GtGsClassMigration >> sourceString: aString [
	self clearScope.
	sourceString := aString.
	scopeDescription := 'a source string'.
	self resetAnalysis
]

{ #category : #printing }
GtGsClassMigration >> stateDescription [
	"Only use the counts recorded at the end of a run: the analysis can signal an Error."

	self hasRun ifFalse: [ ^ 'unrun' ].
	self hasFinished
		ifFalse: [ ^ self isDryRun ifTrue: [ 'dry run failed' ] ifFalse: [ 'migration failed' ] ].
	^ self isDryRun
		ifTrue: [ 'dry run, ' , finishedRebuiltCount printString , ' would be rebuilt, '
				, finishedProblemCount printString , ' problems' ]
		ifFalse: [ 'migrated, ' , finishedRebuiltCount printString , ' rebuilt, '
				, finishedProblemCount printString , ' problems' ]
]

{ #category : #'private - running' }
GtGsClassMigration >> summary [
	^ (self isDryRun ifTrue: [ 'dry run, ' ] ifFalse: [ '' ])
		, self rebuiltCount printString
		, (self isDryRun
				ifTrue: [ ' classes would be rebuilt, ' ]
				ifFalse: [ ' classes rebuilt, ' ]) , self problems size printString
		, ' problems'
		, (self scopeNames
				ifNil: [ ', scope: whole symbol list' ]
				ifNotNil: [ ', scope: ' , self scopeNameCount , ' from ' , scopeDescription ])
]

{ #category : #accessing }
GtGsClassMigration >> symbolList [
	^ symbolList
		ifNil: [ symbolList := GsCurrentSession currentSession symbolList ]
]

{ #category : #accessing }
GtGsClassMigration >> symbolList: aSymbolList [
	symbolList := aSymbolList.
	self resetAnalysis
]

{ #category : #'private - views' }
GtGsClassMigration >> versionDescriptionOf: aClass [
	^ aClass name asString , ' version '
		, (aClass classHistory indexOf: aClass) printString , ' of '
		, aClass classHistory size printString
]

{ #category : #'private - views' }
GtGsClassMigration >> viewProblems [
	"Answer the problems of a finished run. Otherwise answer the problems found so far and those of the analysis, or the message of the Error that stops the analysis."

	| found |
	found := OrderedCollection new.
	self hasRun ifTrue: [ found addAll: self problems ].
	self hasFinished ifTrue: [ ^ found ].
	[ self analysisProblems
		do: [ :each | (found includes: each) ifFalse: [ found add: each ] ] ]
		on: Error
		do: [ :error | found add: (error messageText ifNil: [ error description ]) ].
	^ found
]
