Extension { #name : #GtGsClassMigration }

{ #category : #'*GToolkit-GemStone-Pharo' }
GtGsClassMigration classSide >> migrationForRepositoriesNamed: aCollection inSession: aGtGemStoneSession [
	"Answer a proxy of an unrun migration in aGtGemStoneSession, scoped by the packages of the Iceberg repositories named in aCollection."

	^ aGtGemStoneSession
		evaluateBlockAndWait: [ :repositories | 
			GtGsClassMigration new
				sourceRepositories: repositories;
				yourself ]
		withArguments: {self packageNamesByRepositoryNamed: aCollection}
		serializationStrategy: #GtRsrProxyOnlySerializationStrategy
		autoCommit: false
]

{ #category : #'*GToolkit-GemStone-Pharo' }
GtGsClassMigration classSide >> packageNamesByRepositoryNamed: aCollection [
	"Answer a Dictionary of each Iceberg repository name in aCollection -> Array of its package names, for #sourceRepositories: in the stone, which cannot resolve repositories."

	| result |
	result := Dictionary new.
	aCollection
		do: [ :each | 
			| repository |
			repository := (IceRepository repositoryNamed: each)
					ifNil: [ Error signal: 'GtGsClassMigration: no Iceberg repository named ' , each ].
			result
				at: each asString
				put: (repository workingCopy packageNames collect: [ :name | name asString ])
						asSortedCollection asArray ].
	^ result
]
