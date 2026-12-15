Extension { #name : #GtGsClassMigrationExamples }

{ #category : #'*GToolkit-GemStone-Pharo' }
GtGsClassMigrationExamples >> packageNamesOfGt4gemstone [
	"Read from the local Iceberg working copy, in GT only. Images without a gt4gemstone repository, such as CI images whose Iceberg registry was cleared, check only the missing-repository error."

	<gtExample>
	<return: #Dictionary>
	| packageNamesByRepository packageNames messageText |
	packageNamesByRepository := Dictionary new.
	(IceRepository repositoryNamed: 'gt4gemstone') ifNotNil:
			[ packageNamesByRepository := GtGsClassMigration
					packageNamesByRepositoryNamed: #('gt4gemstone').
			self assert: packageNamesByRepository keys asArray equals: #('gt4gemstone').
			packageNames := packageNamesByRepository at: 'gt4gemstone'.
			self assert: (packageNames includes: 'GToolkit-GemStone').
			self assert: (packageNames includes: 'GToolkit-GemStone-GemStone').
			self assert: packageNames equals: packageNames asSortedCollection asArray ].
	messageText := [ GtGsClassMigration
			packageNamesByRepositoryNamed: #('no-such-repository-GtGsClassMigrationExamples').
		nil ] on: Error do: [ :ex | ex messageText ].
	self
		assert: messageText
		equals: 'GtGsClassMigration: no Iceberg repository named no-such-repository-GtGsClassMigrationExamples'.
	^ packageNamesByRepository
]
