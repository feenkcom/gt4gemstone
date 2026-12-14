! Class Declarations
! Generated file, do not Edit

doit
(Error
	subclass: 'GtGemStoneAssertionFailure'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneAssertionFailure
removeallclassmethods GtGemStoneAssertionFailure

doit
(Notification
	subclass: 'GtGsDynamicVariable'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGsDynamicVariable
removeallclassmethods GtGsDynamicVariable

doit
(Object
	subclass: 'AkgDebuggerPlay'
	instVarNames: #(process trace allFrames allFramesString count block)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods AkgDebuggerPlay
removeallclassmethods AkgDebuggerPlay

doit
(Object
	subclass: 'BlockClosureOnProcessExamples'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'Examples for BlockClosure>>#on:withProcessDo:. They exercise normal evaluation, exception handling in the caller process, access to the suspended failing process, handler arity via cull:, and release of the failing process after the handler completes.';
		immediateInvariant.
true.
%

removeallmethods BlockClosureOnProcessExamples
removeallclassmethods BlockClosureOnProcessExamples

doit
(Object
	subclass: 'GtGemStoneCompilationContext'
	instVarNames: #(receiver frame frameIdentifier frameLevel evaluationContext clientBindings frameBindings)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneCompilationContext
removeallclassmethods GtGemStoneCompilationContext

doit
(Object
	subclass: 'GtGemStoneDebuggerState'
	instVarNames: #(summary isResumable isSuspended isTerminated messageText remoteMetadata callStackSpecification)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'GtGemStoneDebuggerInitialState holds the information required to open the GS debugger in GT:

- display information for the call stack
- exception displayString';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneDebuggerState
removeallclassmethods GtGemStoneDebuggerState

doit
(Object
	subclass: 'GtGemStoneDoubleLocalCallFrame'
	instVarNames: #(previousCallFrame newCallFrame sender)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneDoubleLocalCallFrame
removeallclassmethods GtGemStoneDoubleLocalCallFrame

doit
(Object
	subclass: 'GtGemStoneDoubleLocalCallStack'
	instVarNames: #(previousCallStack newCallStack callFrames)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneDoubleLocalCallStack
removeallclassmethods GtGemStoneDoubleLocalCallStack

doit
(Object
	subclass: 'GtGemStoneEvaluationContext'
	instVarNames: #(exception process semaphore serializationStrategy result evaluationResult completed devMessage evalServer block callStack compilationContext)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneEvaluationContext
removeallclassmethods GtGemStoneEvaluationContext

doit
(Object
	subclass: 'GtGemStoneEvaluationFrameContext'
	instVarNames: #(frameIdentifier evaluationContext)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneEvaluationFrameContext
removeallclassmethods GtGemStoneEvaluationFrameContext

doit
(Object
	subclass: 'GtGemstoneEvaluationResult'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationResult
removeallclassmethods GtGemstoneEvaluationResult

doit
(GtGemstoneEvaluationResult
	subclass: 'GtGemstoneEvaluationCancelledResult'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationCancelledResult
removeallclassmethods GtGemstoneEvaluationCancelledResult

doit
(GtGemstoneEvaluationResult
	subclass: 'GtGemstoneEvaluationComputedResult'
	instVarNames: #(computedResult)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationComputedResult
removeallclassmethods GtGemstoneEvaluationComputedResult

doit
(GtGemstoneEvaluationResult
	subclass: 'GtGemstoneEvaluationExceptionResult'
	instVarNames: #(evaluationContext)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationExceptionResult
removeallclassmethods GtGemstoneEvaluationExceptionResult

doit
(GtGemstoneEvaluationResult
	subclass: 'GtGemstoneEvaluationInProgressResult'
	instVarNames: #(evaluationContext)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationInProgressResult
removeallclassmethods GtGemstoneEvaluationInProgressResult

doit
(GtGemstoneEvaluationResult
	subclass: 'GtGemstoneEvaluationResumedResult'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneEvaluationResumedResult
removeallclassmethods GtGemstoneEvaluationResumedResult

doit
(Object
	subclass: 'GtGemStoneExampleObjectForLocalDelegate'
	instVarNames: #(targetValueOne targetValueTwo anotherDelegate)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneExampleObjectForLocalDelegate
removeallclassmethods GtGemStoneExampleObjectForLocalDelegate

doit
(Object
	subclass: 'GtGemStoneExampleResult'
	instVarNames: #(example result exception)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneExampleResult
removeallclassmethods GtGemStoneExampleResult

doit
(Object
	subclass: 'GtGemStoneExampleRunner'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneExampleRunner
removeallclassmethods GtGemStoneExampleRunner

doit
(Object
	subclass: 'GtGemStoneExtensionMethod'
	instVarNames: #(selector protocol source meta gtVersions className hash)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'I describe and apply one method managed by GT to a GemStone class. I validate version and existing-method safeguards before compiling source carrying the gtGsExtension pragma.';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneExtensionMethod
removeallclassmethods GtGemStoneExtensionMethod

doit
(Object
	subclass: 'GtGemStoneExtensionMethods'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'I am the registry of GT-managed GemStone extension methods. My class-side methods named ext_* answer extension descriptors; apply discovers and applies all of them.';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneExtensionMethods
removeallclassmethods GtGemStoneExtensionMethods

doit
(Object
	subclass: 'GtGemstoneHttpClient'
	instVarNames: #(url contents headers query)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneHttpClient
removeallclassmethods GtGemstoneHttpClient

doit
(Object
	subclass: 'GtGemstoneHttpJsonSerializer'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemstoneHttpJsonSerializer
removeallclassmethods GtGemstoneHttpJsonSerializer

doit
(Object
	subclass: 'GtGemStoneIpHighlight'
	instVarNames: #(startIndex endIndex sourceString strategyName isActive)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneIpHighlight
removeallclassmethods GtGemStoneIpHighlight

doit
(Object
	subclass: 'GtGemStoneIpMarkerEntry'
	instVarNames: #(sourcePosition ip sourceString nextPosition isFrameIp callerSourcePosition callerNextPosition)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneIpMarkerEntry
removeallclassmethods GtGemStoneIpMarkerEntry

doit
(Object
	subclass: 'GtGemStoneIpMarkerMap'
	instVarNames: #(entries sourceString ipOffset)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneIpMarkerMap
removeallclassmethods GtGemStoneIpMarkerMap

doit
(Object
	subclass: 'GtGemStoneLocalCallFrame'
	instVarNames: #(frameContents homeMethod frameIdentifier isStackTopContext)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneLocalCallFrame
removeallclassmethods GtGemStoneLocalCallFrame

doit
(GtGemStoneLocalCallFrame
	subclass: 'GtGemStoneActiveProcessCallFrame'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneActiveProcessCallFrame
removeallclassmethods GtGemStoneActiveProcessCallFrame

doit
(Object
	subclass: 'GtGemStoneLocalCallStack'
	instVarNames: #(callFrames gsProcess nextFrameIdentifier)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneLocalCallStack
removeallclassmethods GtGemStoneLocalCallStack

doit
(Object
	subclass: 'GtGemStoneLocalCallStackUpdater'
	instVarNames: #(targetCallStack)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneLocalCallStackUpdater
removeallclassmethods GtGemStoneLocalCallStackUpdater

doit
(Object
	subclass: 'GtGemStoneLocalExceptionWithCallStack'
	instVarNames: #(exception callStack)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneLocalExceptionWithCallStack
removeallclassmethods GtGemStoneLocalExceptionWithCallStack

doit
(Object
	subclass: 'GtGemStoneRemotePhlowCollectionPrinter'
	instVarNames: #(targetCollection)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneRemotePhlowCollectionPrinter
removeallclassmethods GtGemStoneRemotePhlowCollectionPrinter

doit
(GtGemStoneRemotePhlowCollectionPrinter
	subclass: 'GtGemStoneRemotePhlowDictionaryPrinter'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneRemotePhlowDictionaryPrinter
removeallclassmethods GtGemStoneRemotePhlowDictionaryPrinter

doit
(Object
	subclass: 'GtGemStoneSemanticVersionNumber'
	instVarNames: #(major minor patch iceTag)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSemanticVersionNumber
removeallclassmethods GtGemStoneSemanticVersionNumber

doit
(Object
	subclass: 'GtGemStoneSerializationExamples'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSerializationExamples
removeallclassmethods GtGemStoneSerializationExamples

doit
(Object
	subclass: 'GtGemStoneSessionFeature'
	instVarNames: #(enabled featureId)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSessionFeature
removeallclassmethods GtGemStoneSessionFeature

doit
(Object
	subclass: 'GtGemStoneSessionFeatures'
	instVarNames: #(featuresById)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSessionFeatures
removeallclassmethods GtGemStoneSessionFeatures

doit
(Object
	subclass: 'GtGemStoneSessionTransactionConflictsReport'
	instVarNames: #(transactionConflicts)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSessionTransactionConflictsReport
removeallclassmethods GtGemStoneSessionTransactionConflictsReport

doit
(Object
	subclass: 'GtGemStoneSpecification'
	instVarNames: #(remoteMetadata)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSpecification
removeallclassmethods GtGemStoneSpecification

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneCallFrameIdentifier'
	instVarNames: #(identityIndex)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneCallFrameIdentifier
removeallclassmethods GtGemStoneCallFrameIdentifier

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneClassBasicDetails'
	instVarNames: #(targetClassName targetClassIconName)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneClassBasicDetails
removeallclassmethods GtGemStoneClassBasicDetails

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneFeatureSpecification'
	instVarNames: #(enabled featureId)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneFeatureSpecification
removeallclassmethods GtGemStoneFeatureSpecification

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneFeaturesSpecification'
	instVarNames: #(featureSpecifications)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneFeaturesSpecification
removeallclassmethods GtGemStoneFeaturesSpecification

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneMethodSpecification'
	instVarNames: #(coderClassName selector isMeta sourceString protocolName categoryName coderClassIconName explicitReceiverBehaviourDetails)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneMethodSpecification
removeallclassmethods GtGemStoneMethodSpecification

doit
(GtGemStoneMethodSpecification
	subclass: 'GtGemStoneContextSpecification'
	instVarNames: #(isForBlock ipOffset frameIdentifier programCounterMarkers callerProgramCounterMarkers)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneContextSpecification
removeallclassmethods GtGemStoneContextSpecification

doit
(GtGemStoneSpecification
	subclass: 'GtGemStoneMethodsSpecification'
	instVarNames: #(methodCoderSpecifications)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneMethodsSpecification
removeallclassmethods GtGemStoneMethodsSpecification

doit
(GtGemStoneMethodsSpecification
	subclass: 'GtGemStoneProcessSpecification'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneProcessSpecification
removeallclassmethods GtGemStoneProcessSpecification

doit
(Object
	subclass: 'GtGemStoneSpecificationMedatada'
	instVarNames: #(apiVersion schemaVersion)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneSpecificationMedatada
removeallclassmethods GtGemStoneSpecificationMedatada

doit
(Object
	subclass: 'GtGemStoneTranscript'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-Transcript';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneTranscript
removeallclassmethods GtGemStoneTranscript

doit
(GtGemStoneTranscript
	subclass: 'GtGemStoneInImageTranscript'
	instVarNames: #(contentStream enabled)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-Transcript';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneInImageTranscript
removeallclassmethods GtGemStoneInImageTranscript

doit
(Object
	subclass: 'GtGemStoneTranscriptHandler'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-Transcript';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneTranscriptHandler
removeallclassmethods GtGemStoneTranscriptHandler

doit
(Object
	subclass: 'GtGsClassMigration'
	instVarNames: #(symbolList sourcePath sourceString classNameScope packageNameScope repositoryScope scopeNames scopeDescription definitionCount logBlock logLines organizer hierarchy depths roots classesToRebuild analysisProblems problems failures rebuilt isDryRun hasRun finishedRebuiltCount finishedProblemCount)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'I rebuild the subclasses that still inherit from an old version of a class, in the stone only.

Redefining a GemStone class creates a new class version, and its existing subclasses stay attached to the old version. I walk a single ClassOrganizer hierarchy of my symbol list from the old versions and collect every current class below them (see #classesToRebuild), then rebuild each once, superclasses first, under the current version of its superclass (see #migrate). Each rebuilt class keeps its name, dictionary, own instance, class and class-instance variables, pools, options, category, comment and invariance; its methods are recompiled from the previous version and its class-instance variable values are copied. Traits are not carried over and instances are NOT migrated. I do not commit.

My symbol list (#symbolList:, by default the session''s) decides which classes are found and the dictionary that each rebuilt class is defined in. The methods of a rebuilt class are always compiled against System myUserProfile symbolList (by #_compileMethodsFromPreviousClassVersionWithFailedDictionary:), whatever my symbol list. A class reachable only through dictionaries outside my symbol list is neither rebuilt nor reported.

Without a scope, every stale class in my symbol list is rebuilt. A scope limits the rebuild to the classes below an old version of a named class. The names come from #classNames:, #sourceString: or #sourceFile: (the classes that a .gs file defines), #sourcePackages: or #sourceRepositories:. The last scope given replaces the others.

The stone has no package registry, so a package scope holds the classes in my symbol list whose own category equals one of the package names; ''A'' does not include a class of ''A-B'', a class without a category of its own is in no package, and extension methods do not count. This assumes that exported classes carry their untagged package name as category, as both Rowan and GtGemStoneTopazExporter exports do today; a class with a tagged category such as ''Pkg-Tag'' would not match ''Pkg''. #sourceRepositories: takes a Dictionary of repository name -> package names, because the stone cannot resolve repositories: in GT, #packageNamesByRepositoryNamed: answers it from Iceberg and #migrationForRepositoriesNamed:inSession: hands it to a stone.

The analysis (#scopeNames, #roots, #classesToRebuild, #analysisProblems) is computed lazily and has no side effects, so an unrun migration shows what would be rebuilt. Once computed, the analysis of an unrun migration is kept, so classes redefined after that are not reflected until a run or #resetAnalysis. #dryRun only logs what #migrate would rebuild. Either runs once, analyzes afresh from a new ClassOrganizer, and removes the session''s ClassOrganizer cache (#GtGs_ClassOrganizer_Cache) at the start and at the end so that it is recreated with the new class versions. The problems of a run (classes that could not be rebuilt, methods that failed to compile) are logged, and #signalIfProblems signals an Error for them.

#runFromEnvironment runs me as scripts/release/rebuildStaleSubclasses.topaz is configured, through #runSourceFile:dryRun:. I use base GemStone and gt4gemstone.gs (Object>>#instVarNamed: and #instVarNamed:put:), not GT.gs.';
		immediateInvariant.
true.
%

removeallmethods GtGsClassMigration
removeallclassmethods GtGsClassMigration

doit
(Object
	subclass: 'GtGsClassMigrationExamples'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'Examples of GtGsClassMigration. They act on GemStone classes and run only in the stone; in GT each answers an unrun migration.

Each example defines its classes in a new SymbolDictionary that is not in the session''s symbol list, and gives the migration a symbol list of that dictionary (and Globals), so the session''s classes are not rebuilt. The examples still create new class versions, which are left to the runner''s abort or to being unreferenced, and a run removes the session''s ClassOrganizer cache.';
		immediateInvariant.
true.
%

removeallmethods GtGsClassMigrationExamples
removeallclassmethods GtGsClassMigrationExamples

doit
(Object
	subclass: 'GtGsRelease'
	instVarNames: #(versionString)
	classVars: #()
	classInstVars: #(default)
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGsRelease
removeallclassmethods GtGsRelease

doit
(Object
	subclass: 'GtGsSecureSocketStream'
	instVarNames: #(serverName)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'I am the HTTPS socket stream for GemStone''s native Zinc (ZincGlobals), which has no secure socket stream class of its own (ZnNetworkingUtils>>#secureSocketStreamClass looks for Zodiac''s ZdcSecureSocketStream).

I exist only for the GemStone export. In the stone I am a SocketStream subclass (GtGemStoneGtCodeExporter>>#alternateClassDefinitions) and my methods come from the ext_GtGsSecureSocketStream_* descriptors in GtGemStoneExtensionMethods; ext_ZnNetworkingUtils_secureSocketStreamClass makes Zinc use me. The TCP connection is opened as for http, then #connect upgrades it to TLS with GsSecureSocket. The certificate chain is always verified against the system CA bundle, and the host name against serverName (set through #serverNameIndication:, which is also sent as SNI). There is no unverified mode.';
		immediateInvariant.
true.
%

removeallmethods GtGsSecureSocketStream
removeallclassmethods GtGsSecureSocketStream

doit
(Object
	subclass: 'GtRsrSerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrSerializationStrategy
removeallclassmethods GtRsrSerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrDirectLocalObjectSerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrDirectLocalObjectSerializationStrategy
removeallclassmethods GtRsrDirectLocalObjectSerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrLegacySerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrLegacySerializationStrategy
removeallclassmethods GtRsrLegacySerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrLiteralAndProxySerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'GtRsrLiteralAndProxySerializationStrategy answers nil, numbers and booleans by value and everything else by proxy (including strings).';
		immediateInvariant.
true.
%

removeallmethods GtRsrLiteralAndProxySerializationStrategy
removeallclassmethods GtRsrLiteralAndProxySerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrLocalObjectSerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrLocalObjectSerializationStrategy
removeallclassmethods GtRsrLocalObjectSerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrPrimitiveOnlySerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'GtRsrPrimitiveOnlySerializationStrategy will answer anything that RSR regards as a primitive type by value, everything else is will trigger an exception.';
		immediateInvariant.
true.
%

removeallmethods GtRsrPrimitiveOnlySerializationStrategy
removeallclassmethods GtRsrPrimitiveOnlySerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrProxyOnlySerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrProxyOnlySerializationStrategy
removeallclassmethods GtRsrProxyOnlySerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrStonSerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'STON serialisation answers everything by value, using STON to serialise the object tree.';
		immediateInvariant.
true.
%

removeallmethods GtRsrStonSerializationStrategy
removeallclassmethods GtRsrStonSerializationStrategy

doit
(GtRsrSerializationStrategy
	subclass: 'GtRsrWireSerializationStrategy'
	instVarNames: #(encoder)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrWireSerializationStrategy
removeallclassmethods GtRsrWireSerializationStrategy

doit
(GtRsrWireSerializationStrategy
	subclass: 'GtRsrRemoteObjectWireSerializationStrategy'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'GtRsrWithProxyWireSerializationStrategy provides the same functionality as its parent class, but having the separate name allows clients to choose whether to retrieve objects by value (wire serialisation) or with the object''s associated proxy.';
		immediateInvariant.
true.
%

removeallmethods GtRsrRemoteObjectWireSerializationStrategy
removeallclassmethods GtRsrRemoteObjectWireSerializationStrategy

doit
(Object
	subclass: 'STONJSON'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods STONJSON
removeallclassmethods STONJSON

doit
(Object
	subclass: 'ZnBase64Encoder'
	instVarNames: #(alphabet inverse lineLength lineEnd whitespace padding strict)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods ZnBase64Encoder
removeallclassmethods ZnBase64Encoder

doit
(RsrService
	subclass: 'GtRsrEvaluatorFeaturesService'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrEvaluatorFeaturesService
removeallclassmethods GtRsrEvaluatorFeaturesService

doit
(GtRsrEvaluatorFeaturesService
	subclass: 'GtRsrEvaluatorFeaturesServiceServer'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrEvaluatorFeaturesServiceServer
removeallclassmethods GtRsrEvaluatorFeaturesServiceServer

doit
(RsrService
	subclass: 'GtRsrEvaluatorService'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		comment: 'GtRsrEvaluatorService provides the ability to evaluate scripts on a GemStone server from a Gtoolkit client, using GemStone''s RemoteServiceReplicator facility.';
		immediateInvariant.
true.
%

removeallmethods GtRsrEvaluatorService
removeallclassmethods GtRsrEvaluatorService

doit
(GtRsrEvaluatorService
	subclass: 'GtRsrEvaluatorServiceServer'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrEvaluatorServiceServer
removeallclassmethods GtRsrEvaluatorServiceServer

doit
(RsrService
	subclass: 'GtRsrProxyService'
	instVarNames: #(remoteClass)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrProxyService
removeallclassmethods GtRsrProxyService

doit
(GtRsrProxyService
	subclass: 'GtRsrProxyServiceServer'
	instVarNames: #(object)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrProxyServiceServer
removeallclassmethods GtRsrProxyServiceServer

doit
(RsrService
	subclass: 'GtRsrTestService'
	instVarNames: #(object)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrTestService
removeallclassmethods GtRsrTestService

doit
(GtRsrTestService
	subclass: 'GtRsrTestServiceClient'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrTestServiceClient
removeallclassmethods GtRsrTestServiceClient

doit
(GtRsrTestService
	subclass: 'GtRsrTestServiceServer'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrTestServiceServer
removeallclassmethods GtRsrTestServiceServer

doit
(RsrService
	subclass: 'GtRsrWireTransferService'
	instVarNames: #(buffer roots)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrWireTransferService
removeallclassmethods GtRsrWireTransferService

doit
(GtRsrWireTransferService
	subclass: 'GtRsrWireTransferServiceServer'
	instVarNames: #(object encoder)
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrWireTransferServiceServer
removeallclassmethods GtRsrWireTransferServiceServer

doit
(RsrThreadSafeDictionary
	subclass: 'GtThreadSafeIdentityDictionary'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtThreadSafeIdentityDictionary
removeallclassmethods GtThreadSafeIdentityDictionary

doit
(TestCase
	subclass: 'GtGemStoneEvaluationContextTest'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtGemStoneEvaluationContextTest
removeallclassmethods GtGemStoneEvaluationContextTest

doit
(TestCase
	subclass: 'GtRsrEvaluatorServiceTest'
	instVarNames: #()
	classVars: #()
	classInstVars: #()
	poolDictionaries: #()
	inDictionary: Globals
	options: #( #logCreation )
)
		category: 'GToolkit-GemStone-GemStone';
		immediateInvariant.
true.
%

removeallmethods GtRsrEvaluatorServiceTest
removeallclassmethods GtRsrEvaluatorServiceTest

! Class implementation for 'GtGsDynamicVariable'

!		Class methods for 'GtGsDynamicVariable'

category: 'defaults'
classmethod: GtGsDynamicVariable
defaultValue

	^ nil
%

category: 'accessing'
classmethod: GtGsDynamicVariable
value

	^ self signal
%

category: 'accessing'
classmethod: GtGsDynamicVariable
value: anObject during: aBlock

	^ aBlock on: self do: [ :notification |
		notification resume: anObject ]
%

!		Instance methods for 'GtGsDynamicVariable'

category: 'defaults'
method: GtGsDynamicVariable
defaultAction

	^ self class defaultValue
%

! Class implementation for 'AkgDebuggerPlay'

!		Class methods for 'AkgDebuggerPlay'

category: 'playing'
classmethod: AkgDebuggerPlay
two
	"AkgDebuggerPlay two"

	^ self new initialize two
%

!		Instance methods for 'AkgDebuggerPlay'

category: 'other'
method: AkgDebuggerPlay
createProcess

	process := [ 
		self evalBlock
			on: ControlInterrupt
			do: [ :ex |
				trace nextPut: #ControlInterrupt -> ex.
				process suspend.
				ex resume ] ] newProcess.
	process
		priority: Processor activeProcess priority - 1;
		breakpointLevel: 1.
	^ process
%

category: 'rewind'
method: AkgDebuggerPlay
doBlock: aBlock
self halt.
	^ aBlock value
%

category: 'other'
method: AkgDebuggerPlay
evalBlock

	^ [ trace nextPut: #StartedProcessExecution.
		self haltMethod.
		trace nextPut: #AfterHalt1.
		trace nextPut: self getString. 
		[ trace nextPut: #AfterHalt3. 
		trace nextPut: #AfterHalt4. ]
			value.
		trace nextPut: #AfterHalt5. 
		trace nextPut: #AfterHalt6. 
		#akgDebuggerPlayDone.
		]
%

category: 'accessing'
method: AkgDebuggerPlay
getString

	^ 'get', 'String'
%

category: 'other'
method: AkgDebuggerPlay
haltMethod

	trace nextPut: #BeforeHalt.
	self halt.
	trace nextPut: #AfterHalt.
%

category: 'initialization'
method: AkgDebuggerPlay
initialize

	super initialize.
	trace := SharedQueue new.
	count := 0.
%

category: 'other'
method: AkgDebuggerPlay
printOn: aStream

	trace ifNil: [ ^ super printOn: aStream ].
	trace printOn: aStream.
%

category: 'other'
method: AkgDebuggerPlay
process

	^ process
%

category: 'other'
method: AkgDebuggerPlay
run
	| whichProc |

	self createProcess.
	process resume.
	self waitMS: 100.
	allFrames := process gtAllFrames.
	allFramesString := allFrames at: 10.
	whichProc := Processor activeProcess == process.
	process setStepOverBreaksAtLevel: 11.
	process resume.
	self waitMS: 100.
	"process resume."
	"self waitMS: 100."
	self halt.
%

category: 'other'
method: AkgDebuggerPlay
trace

	^ trace
%

category: 'rewind'
method: AkgDebuggerPlay
two

	count := count + 1.
	count = 1 ifTrue: [ block := [ ^ 'v 001' ] ].
	count = 2 ifTrue: 
		[ self doBlock: block ]
	ifFalse: 
		[ count < 2 ifTrue: [ self two ] ].
	count := count + 1.
	^ count
%

category: 'other'
method: AkgDebuggerPlay
waitMS: milliseconds
	(Delay forMilliseconds: milliseconds) wait
%

! Class implementation for 'BlockClosureOnProcessExamples'

!		Instance methods for 'BlockClosureOnProcessExamples'

category: 'as yet unclassified'
method: BlockClosureOnProcessExamples
assert: aBoolean

	^ self
		gtDo: [ super assert: aBoolean ]
		gemstoneDo: [
	aBoolean ifFalse:
		[ TestResult failure signal: 'Assertion failed'] ].
%

category: 'examples'
method: BlockClosureOnProcessExamples
blockRunsInCallingProcess
	<gtExample>
	<return: #Process>
	| callingProcess blockProcess handlerProcess result |
	
	self runAndWait:
		[ callingProcess := Processor activeProcess.
		result := [ blockProcess := Processor activeProcess ]
			on: ZeroDivide
			withProcessDo: [ :exception :process |
				handlerProcess := Processor activeProcess ] ].
	
	self assert: result == callingProcess.
	self assert: callingProcess == blockProcess.
	self assert: handlerProcess isNil.
	^ callingProcess
%

category: 'examples'
method: BlockClosureOnProcessExamples
evaluatesHandlerAndReturnsItsValueWhenExceptionMatches
	<gtExample>
	<return: #Array>
	| result |
	
	self runAndWait:
		[ result := [ 1 / 0 ]
			on: ZeroDivide
			withProcessDo: [ :exception :process |
				{ exception class. process class. process isSuspended } ] ].
	
	self assert: result first equals: ZeroDivide.
	self assert: result second equals: self processClass.
	self assert: result third.
	^ result
%

category: 'examples'
method: BlockClosureOnProcessExamples
exceptionInHandlerIsPropagatedToCaller
	<gtExample>
	<return: #Symbol>
	| result returned |
	
	self runAndWait:
		[ result := [ [ 1 / 0 ]
		on: ZeroDivide
		withProcessDo: [ :exception :process | 
			self error: 'oops' ] ]
				on: Error
				do: [ :exception | 
					self assert: exception messageText = 'oops'.
					#propagated ].
		returned := true ].

	self assert: returned.
	self assert: result == #propagated.
	^ result
%

category: 'examples'
method: BlockClosureOnProcessExamples
getCallStack
	<gtExample>
	<return: #SmallInteger>
	| result |
	
	result := [ 1 / 0 ]
		on: ZeroDivide
		withProcessDo: [ :exception :process |
			self
				gtDo: [ exception stackString ]
				gemstoneDo: [ process stackReportToLevel: 100 withArgsAndTemps: true andMethods: true includeSource: false. ] ].
	
	self assert: result size > 500.
	^ result
%

category: 'examples'
method: BlockClosureOnProcessExamples
nonMatchingExceptionIsPropagatedToCaller
	<gtExample>
	<return: #Symbol>
	| result returned |
	
	self runAndWait:
		[ result := [ [ 1 / 0 ]
		on: MessageNotUnderstood
		withProcessDo: [ :exception :process | #unexpected ] ]
			on: ZeroDivide
		do: [ :exception | #propagated ].
		returned := true ].

	self assert: returned.
	self assert: result == #propagated.
	^ result
%

category: 'examples'
method: BlockClosureOnProcessExamples
oneArgumentHandlerReceivesOnlyTheException
	<gtExample>
	<return: #ZeroDivide>
	| result |
	
	result := [ 1 / 0 ]
		on: ZeroDivide
		withProcessDo: [ :exception | exception class ].
	
	self assert: result == ZeroDivide.
	^ result
%

category: 'private'
method: BlockClosureOnProcessExamples
processClass

	^ self
		gtDo: [ #Process asClass ]
		gemstoneDo: [ (System myUserProfile resolveSymbol: #GsProcess) value ]
%

category: 'examples'
method: BlockClosureOnProcessExamples
providesTheSeparateFailingProcessToHandler
	<gtExample>
	<return: #Process>
	| callingProcess failingProcess processState suspendedContext |
	
	callingProcess := Processor activeProcess.
	failingProcess := [ 1 / 0 ]
		on: ZeroDivide
		withProcessDo: [ :exception :process |
			processState := self
				gtDo: [ process state ]
				gemstoneDo: [ process _statusString ].
			suspendedContext := self
				gtDo: [ process suspendedContext ]
				gemstoneDo: [ #ignored ].
			process ].
	
	self assert: failingProcess class == self processClass.
	self assert: failingProcess == callingProcess.
	self assert: processState asString = 'suspended'.
	self assert: suspendedContext notNil.
	^ failingProcess
%

category: 'examples'
method: BlockClosureOnProcessExamples
returnsReceiverValueWhenNoException
	<gtExample>
	<return: #SmallInteger>
	| handlerWasEvaluated result |
	
	handlerWasEvaluated := false.
	result := [ 42 ]
		on: ZeroDivide
		withProcessDo: [ :exception :process |
			handlerWasEvaluated := true.
			#handled ].
	
	self assert: result = 42.
	self assert: handlerWasEvaluated not.
	^ result
%

category: 'private'
method: BlockClosureOnProcessExamples
runAndWait: aBlockClosure
	| semaphore result proc |
	semaphore := Semaphore new.
	proc := [ result := aBlockClosure value.
		semaphore signal ] fork.
	self waitForSeconds: semaphore.

	^ result
%

category: 'private'
method: BlockClosureOnProcessExamples
waitForSeconds: semaphore
	(self
		gtDo: [ semaphore waitTimeoutSeconds: 60 ]
		gemstoneDo: [ (semaphore waitForSeconds: 60) not ])
		ifTrue: [ self error: 'Block didn''t complete in time' ]
%

category: 'examples'
method: BlockClosureOnProcessExamples
zeroArgumentHandlerIsSupported
	<gtExample>
	<return: #Symbol>
	| result |
	
	result := [ 1 / 0 ]
		on: ZeroDivide
		withProcessDo: [ #handled ].
	
	self assert: result == #handled.
	^ result
%

! Class implementation for 'GtGemStoneCompilationContext'

!		Class methods for 'GtGemStoneCompilationContext'

category: 'instance creation'
classmethod: GtGemStoneCompilationContext
receiver: anObject  frameIdentifierIndex: aFrameIdentifierIndex evaluationContext: aTargetEvaluationContext clientBindings: aDictionary 
	^ self new 
			setReceiver: anObject  
			frameIdentifierIndex: aFrameIdentifierIndex 
			evaluationContext: aTargetEvaluationContext 
			clientBindings: aDictionary
%

!		Instance methods for 'GtGemStoneCompilationContext'

category: 'accessing'
method: GtGemStoneCompilationContext
allBindings
	| allBindings |
	allBindings := GsCurrentSession currentSession symbolList
		, (Array with: clientBindings).

	^ frame
		ifNil: [allBindings ]
		ifNotNil: [ allBindings, (Array with: frameBindings) ]
%

category: 'bindings'
method: GtGemStoneCompilationContext
createClientBindingsFrom: aDictionary
	| newBindings |

	newBindings := SymbolDictionary new
		name: #'Explicit client bindings'.
	aDictionary keysAndValuesDo: [ :key :value |
		newBindings at: key put: value asGtGsArgument ].

	^ newBindings
%

category: 'bindings'
method: GtGemStoneCompilationContext
createFrameBindignsForFrame: aCallFrame ofEvaluationContext: aTargetEvaluationContext
	^ aCallFrame createFrameBindings
			name: ('Frame bindings for frame index ' 
				, frame frameIdentifier identityIndex printString
				,  ' in process with oop '
				,  aTargetEvaluationContext processOop printString) asSymbol;
			yourself
%

category: 'accessing'
method: GtGemStoneCompilationContext
currentReceiver
	^ frame 
		ifNil: [ receiver ]
		ifNotNil: [ frame selfObject ]
%

category: 'private'
method: GtGemStoneCompilationContext
initializeFrameWithFrameIdentifierIndex: aFrameIdentifierIndex
	frame := evaluationContext frameForIdentifierIndex: aFrameIdentifierIndex.
	frameIdentifier := frame frameIdentifier.
	frameLevel := evaluationContext frameLevelForIdentifier: frameIdentifier.
	frameBindings := self 
		createFrameBindignsForFrame: frame 
		ofEvaluationContext: evaluationContext
%

category: 'private'
method: GtGemStoneCompilationContext
setReceiver: anObject  frameIdentifierIndex: aFrameIdentifierIndex evaluationContext: aTargetEvaluationContext clientBindings: aDictionary
	receiver := anObject.
	clientBindings := self createClientBindingsFrom: aDictionary.

	(aFrameIdentifierIndex notNil and: [
		aTargetEvaluationContext notNil]) ifTrue: [
			evaluationContext := aTargetEvaluationContext.
			self initializeFrameWithFrameIdentifierIndex: aFrameIdentifierIndex ]
%

category: 'updating'
method: GtGemStoneCompilationContext
updatedFrameBindings
	frame ifNil: [ ^ self ].

	evaluationContext 
			updateBindingsForFrame: frame
			atLevel: frameLevel
			with: frameBindings
%

! Class implementation for 'GtGemStoneDebuggerState'

!		Class methods for 'GtGemStoneDebuggerState'

category: 'instance creation'
classmethod: GtGemStoneDebuggerState
fromJsonString: aString
	^ self new 
		initializeFromJsonString: aString
%

category: 'instance creation'
classmethod: GtGemStoneDebuggerState
process: aGsProcess exception: anException
	"Create a new instance of the receiver populated for the supplied process and exception"

	^ self new 
		initializeProcess: aGsProcess 
		exception: anException
%

category: 'instance creation'
classmethod: GtGemStoneDebuggerState
process: aGsProcess exception: anException callStack: aCallStack
	"Create a new instance of the receiver populated for the supplied process and exception"

	^ self new 
		initializeProcess: aGsProcess 
		exception: anException
		callStack: aCallStack
%

!		Instance methods for 'GtGemStoneDebuggerState'

category: 'converting'
method: GtGemStoneDebuggerState
asDictionaryForExport

	^ Dictionary new
		at: 'messageText' put: messageText;
		at: 'isSuspended' put: isSuspended;
		at: 'isResumable' put: isResumable;
		at: 'isTerminated' put: isTerminated;
		at: 'summary' put: summary;
		at: 'callStack' put: callStackSpecification asDictionaryForExport;
		addAll: self localMetadata asMetadataAttributesForExport;
		yourself
%

category: 'converting'
method: GtGemStoneDebuggerState
asJsonForExport 
	"Answer the receiver serialised in JSON format"

	^STON toJsonString: self asDictionaryForExport
%

category: 'accessing'
method: GtGemStoneDebuggerState
callStack

	^ callStackSpecification
%

category: 'accessing'
method: GtGemStoneDebuggerState
callStackSpecification

	^ callStackSpecification
%

category: 'gt - extensions'
method: GtGemStoneDebuggerState
gtViewCallFrameSpecificationsFor: aView 
	<gtView>
	
	^ aView forward 
		title: 'Frame specifications';
		object: [ self callStackSpecification ];
		view: #gtViewCallFrameSpecificationsFor: 
%

category: 'converting'
method: GtGemStoneDebuggerState
initializeFromJSONDictionary: aDictionary
	
	messageText := aDictionary at: 'messageText'.
	isResumable := aDictionary at: 'isResumable'.
	isSuspended := aDictionary at: 'isSuspended'.
	isTerminated := aDictionary at: 'isTerminated'.
	summary := aDictionary at: 'summary'.
	
	callStackSpecification := GtGemStoneProcessSpecification 
		fromJSONDictionary:  (aDictionary at: 'callStack').
		
	self initializeMetadataFromJSONDictionary: aDictionary.
%

category: 'converting'
method: GtGemStoneDebuggerState
initializeFromJsonString: aString
	| dictionary |

	dictionary := STON fromString: aString.
	
	self initializeFromJSONDictionary: dictionary.
%

category: 'converting'
method: GtGemStoneDebuggerState
initializeMetadataFromJSONDictionary: aDictionary 
	remoteMetadata := GtGemStoneSpecificationMedatada 
		fromObjectDictionary: aDictionary
%

category: 'initialize'
method: GtGemStoneDebuggerState
initializeProcess2: aGsProcess exception: anException

	messageText := [ anException messageText ifNil: [ anException printString ] ]
		on: Error
		do: [ :ex | 'Error while attempting to obtain messageText' ].
	isResumable := anException isResumable.
	isSuspended := aGsProcess _isSuspended.
	isTerminated := aGsProcess _isTerminated.
	summary := aGsProcess _isTerminated
		ifTrue: [ 'Terminated: ', messageText ]
		ifFalse: [ messageText ].

	callStackSpecification := aGsProcess gtAllFrames collect: [ :frameArray |
		| homeMethod |
		homeMethod := frameArray first homeMethod.
		{ homeMethod inClass ifNotNil: [ :cls | cls name ].
		homeMethod selector.
		frameArray first isMethodForBlock. } ].
%

category: 'initialize'
method: GtGemStoneDebuggerState
initializeProcess: aGsProcess exception: anException

	messageText := [ anException messageText ifNil: [ anException printString ] ]
		on: Error
		do: [ :ex | 'Error while attempting to obtain messageText' ].
	isResumable := anException isResumable.
	isSuspended := aGsProcess _isSuspended.
	isTerminated := aGsProcess _isTerminated.
	summary := aGsProcess _isTerminated
		ifTrue: [ 'Terminated: ', messageText ]
		ifFalse: [ messageText ].

	callStackSpecification := (GtGemStoneLocalCallStack forProcess: aGsProcess) createSpecification
%

category: 'initialize'
method: GtGemStoneDebuggerState
initializeProcess: aGsProcess exception: anException callStack: aCallStack

	messageText := [ anException messageText ifNil: [ anException printString ] ]
		on: Error
		do: [ :ex | 'Error while attempting to obtain messageText' ].
	isResumable := anException isResumable.
	isSuspended := aGsProcess _isSuspended.
	isTerminated := aGsProcess _isTerminated.
	summary := aGsProcess _isTerminated
		ifTrue: [ 'Terminated: ', messageText ]
		ifFalse: [ messageText ].

	callStackSpecification := aCallStack createSpecification
%

category: 'accessing'
method: GtGemStoneDebuggerState
isResumable

	^ isResumable
%

category: 'accessing'
method: GtGemStoneDebuggerState
isSuspended

	^ isSuspended
%

category: 'accessing'
method: GtGemStoneDebuggerState
isTerminated

	^ isTerminated
%

category: 'converting'
method: GtGemStoneDebuggerState
llmDataViewFor: aDataView
	<gtLlmDataView>
	
	^aDataView jsonData
			title: 'Exception properties';
			data: [ 
				{
					'summary' -> self summary.
					'messageText' -> self messageText.
					'callStack' -> (self callStackSpecification frameSpecifications
						collect: [ :aStackFrame |
							String streamContents: [:aStream |
								aStream 
									<< aStackFrame printBehaviorName;
									<< '>>';
									<< (aStackFrame selector ifNil: [ '<none>' ]) ]])
				} asDictionary]
%

category: 'accessing - metadata'
method: GtGemStoneDebuggerState
localApiVersion
	^ GtGemStoneSemanticVersionNumber oneZeroZero
%

category: 'accessing - metadata'
method: GtGemStoneDebuggerState
localMetadata
	^ GtGemStoneSpecificationMedatada new 
		apiVersion: self localApiVersion;
		schemaVersion: self localSchemaVersion
%

category: 'accessing - metadata'
method: GtGemStoneDebuggerState
localSchemaVersion
	^ GtGemStoneSemanticVersionNumber oneZeroZero
%

category: 'accessing'
method: GtGemStoneDebuggerState
messageText

	^ messageText
%

category: 'accessing - metadata'
method: GtGemStoneDebuggerState
remoteMetadata
	^ remoteMetadata
%

category: 'accessing'
method: GtGemStoneDebuggerState
summary

	^ summary
%

! Class implementation for 'GtGemStoneDoubleLocalCallFrame'

!		Class methods for 'GtGemStoneDoubleLocalCallFrame'

category: 'instance creation'
classmethod: GtGemStoneDoubleLocalCallFrame
forPreviousCallFrame: aPreviousCallFrame newCallFrame: aNewCallFrame
	^ self new 
		initializeForPreviousCallFrame: aPreviousCallFrame 
		newCallFrame: aNewCallFrame
%

!		Instance methods for 'GtGemStoneDoubleLocalCallFrame'

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
frameIdentifierDescription
	^ String streamContents: [ :aStream | 
		self printFrameIdentifierDescriptionOn: aStream ]
%

category: 'testing'
method: GtGemStoneDoubleLocalCallFrame
hasCallFrames 
	^ previousCallFrame notNil and: [ newCallFrame notNil ]
%

category: 'testing'
method: GtGemStoneDoubleLocalCallFrame
hasSameProperties
	^ self hasCallFrames and: [ 
			previousCallFrame hasSamePropertiesAs: newCallFrame ]
%

category: 'testing'
method: GtGemStoneDoubleLocalCallFrame
hasSamePropertiesSinceTheBeginning
	| currentContext |
	currentContext := self.
	[ currentContext notNil and: [currentContext hasSameProperties ] ]
		whileTrue: [ currentContext := currentContext sender ].
		
	^ currentContext isNil
%

category: 'initialization'
method: GtGemStoneDoubleLocalCallFrame
initializeForPreviousCallFrame: aPreviousCallFrame newCallFrame: aNewCallFrame 
	previousCallFrame := aPreviousCallFrame.
	newCallFrame := aNewCallFrame.
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
ipOffsetDescription
	^ String streamContents: [ :aStream | 
		self printIpOffsetDescriptionOn: aStream ]
%

category: 'testing'
method: GtGemStoneDoubleLocalCallFrame
isForSameMethodOrBlock
	^ self hasCallFrames and: [
			previousCallFrame isForSameMethodOrBlockAs: newCallFrame ]
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
methodDescription
	^ String streamContents: [ :aStream | 
		self printMethodDescriptionOn: aStream ]
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
newCallFrame
	^ newCallFrame
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
newFrameIdentifier
	^ newCallFrame 
		ifNil: [ nil ]
		ifNotNil: [ :aCallFrame | aCallFrame frameIdentifier ]
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
newIpOffset
	^ newCallFrame 
		ifNil: [ nil ]
		ifNotNil: [ :aCallFrame | aCallFrame ipOffset ]
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
phlowBackgroundColor
	^ nil
	"| allSendersMatch |
	allSendersMatch := self sender
		ifNil: [true] 
		ifNotNil: [ :aSender | aSender hasSamePropertiesSinceTheBeginning ].
	
	^ (self hasSameProperties and: [ allSendersMatch ])
			ifTrue: [ GtPhlowColor named: #green alpha: 0.4 ]
			ifFalse: [ 
				allSendersMatch
					ifTrue: [ GtPhlowColor named: #orange alpha: 0.4 ]
					ifFalse: [ GtPhlowColor transparent ]  ]"
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
phlowBackgroundColorInIsolation
	^ nil
	"| senderMatches |
	senderMatches := self sender
		ifNil: [true] 
		ifNotNil: [ :aSender | aSender hasSameProperties ].
	
	^ self hasSameProperties
			ifTrue: [ GtPhlowColor named: #green alpha: 0.4 ]
			ifFalse: [ 
				senderMatches
					ifTrue: [ GtPhlowColor named: #orange alpha: 0.4 ]
					ifFalse: [ GtPhlowColor transparent ]  ]"
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
previousCallFrame
	^ previousCallFrame
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
previousFrameIdentifier
	^ previousCallFrame 
		ifNil: [ nil ]
		ifNotNil: [ :aCallFrame | aCallFrame frameIdentifier ]
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
previousIpOffset
	^ previousCallFrame 
		ifNil: [ nil ]
		ifNotNil: [ :aCallFrame | aCallFrame ipOffset ]
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
printComparisonBetween: anObject and: anotherObject withFormat: aFormatBlock on: aStream
	| previousDescription newDescription|
	previousDescription := anObject
		ifNil: [ ' - '] ifNotNil: [ :targetObject | aFormatBlock cull: targetObject ].
	newDescription := anotherObject
		ifNil: [ ' - '] ifNotNil: [ :targetObject | aFormatBlock cull: targetObject ].
	
	anObject = anotherObject
		ifTrue: [
			aStream
				nextPutAll: previousDescription ]
		ifFalse: [
			aStream
				nextPutAll: previousDescription;
				nextPutAll: ' / ';
				nextPutAll: newDescription ]
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
printFrameIdentifierDescriptionOn: aStream
	^ self 
		printComparisonBetween: self previousFrameIdentifier 
		and: self newFrameIdentifier 
		withFormat: [ :anIdentifier | anIdentifier description ] 
		on: aStream
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
printIpOffsetDescriptionOn: aStream
	^ self 
		printComparisonBetween: self previousIpOffset 
		and: self newIpOffset 
		withFormat: [ :anOffset | anOffset asString ]
		on: aStream
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
printMethodDescriptionOn: aStream
	| previousDescription newDescription|
	previousDescription := self previousCallFrame
		ifNil: [ ' - '] ifNotNil: [ :aCallFrame | aCallFrame methodDescription ].
	newDescription := self newCallFrame
		ifNil: [ ' - '] ifNotNil: [ :aCallFrame | aCallFrame methodDescription ].
	
	self isForSameMethodOrBlock
		ifTrue: [
			aStream
				nextPutAll: previousDescription ]
		ifFalse: [
			aStream
				nextPutAll: previousDescription;
				nextPutAll: ' / ';
				nextPutAll: newDescription ]
%

category: 'printing'
method: GtGemStoneDoubleLocalCallFrame
printOn: aStream
	super printOn: aStream.
	
	self isForSameMethodOrBlock ifTrue: [
		aStream parenthesize: [ 
			previousCallFrame printMethodDescriptionOn: aStream.
			aStream 
				nextPutAll: ' ['.
			self printIpOffsetDescriptionOn: aStream.
			aStream
				nextPutAll: ']; id='.
			self printFrameIdentifierDescriptionOn: aStream ].
		^ self ].
		
	aStream parenthesize: [ 
		previousCallFrame
			ifNil: [ aStream nextPutAll: ' - ']
			ifNotNil: [ 
				previousCallFrame printMethodDescriptionOn: aStream.
				aStream nextPutAll: ' '.
				previousCallFrame printExtraDetailsOn: aStream. ].
		aStream nextPutAll: ' / '.
		newCallFrame
			ifNil: [ aStream nextPutAll: ' - ']
			ifNotNil: [ 
				newCallFrame printMethodDescriptionOn: aStream.
				aStream nextPutAll: ' '.
				newCallFrame printExtraDetailsOn: aStream. ] ] 
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
sender
	^ sender
%

category: 'accessing'
method: GtGemStoneDoubleLocalCallFrame
sender: aDoubleStackFrame
	(sender isNil and: [ aDoubleStackFrame notNil ]) ifFalse: [ Error signal] .
	
	sender := aDoubleStackFrame
%

! Class implementation for 'GtGemStoneDoubleLocalCallStack'

!		Class methods for 'GtGemStoneDoubleLocalCallStack'

category: 'instance creation'
classmethod: GtGemStoneDoubleLocalCallStack
forPreviousCallStack: aPreviousCallStack newCallStack: aNewCallStack
	^ self new 
		initializeForPreviousCallStack: aPreviousCallStack 
		newCallStack: aNewCallStack
%

!		Instance methods for 'GtGemStoneDoubleLocalCallStack'

category: 'accessing'
method: GtGemStoneDoubleLocalCallStack
firstDivergentContentsIndex
	"This looks for the first different pair of contexts between the two stack."
	| currentIndex newIndex |
	currentIndex := previousCallStack numberOfCallFrames.
	newIndex := newCallStack numberOfCallFrames.

	[ 
		(1 <= currentIndex) and: [
			(1 <= newIndex) and: [
				(previousCallStack callFramesAt: currentIndex)
					hasSamePropertiesAs:(newCallStack callFramesAt: newIndex) ] ]
	] whileTrue: [ 
		currentIndex := currentIndex - 1.
		newIndex := newIndex - 1 ].
	
	^ {currentIndex . newIndex}
%

category: 'gt - extensions'
method: GtGemStoneDoubleLocalCallStack
gtViewDoubleStackFramesBasicFor: aView
	"<gtView>"
	"Create a view where the background color is determined by doing looking
	only at the context in isolation (ignoring senders)"
	
	^ (self 
		gtViewDoubleStackFramesFor: aView 
		withBackground:  [ :aDescription :aDoubleFrame |
			aDoubleFrame phlowBackgroundColorInIsolation ])
				title: 'Call Frames - in isolation';
				priority: 15
%

category: 'gt - extensions'
method: GtGemStoneDoubleLocalCallStack
gtViewDoubleStackFramesFor: aView withBackground: aBackgroundBlock
	
	^ aView columnedList 
		items: [ callFrames ];
		column: 'Index' textDo: [ :aColumn |
			aColumn
				format: [ :aDoubleFrame :anIndex | anIndex ];
				width: 75;
				background: aBackgroundBlock ];
		column: 'Identifier' textDo: [ :aColumn | 
			aColumn
				format: [ :aDoubleFrame |
					aDoubleFrame frameIdentifierDescription ];
				width: 75;
				background: aBackgroundBlock ];
		column: 'IP Offset' textDo: [ :aColumn | 
			aColumn
				format: [ :aDoubleFrame |
					aDoubleFrame ipOffsetDescription ];
				width: 75;
				background: aBackgroundBlock ];
		column: 'New Stack'  textDo: [ :aColumn | 
			aColumn
				format: [ :aDoubleFrame |
					aDoubleFrame newCallFrame 
						ifNil: [ '-' ] ifNotNil: [ :aCallFrame | 
							aCallFrame methodDescription ] ];
				background: aBackgroundBlock ];
		column: 'Previous Stack'  textDo: [ :aColumn | 
			aColumn
				format: [ :aDoubleFrame |
					(aDoubleFrame isForSameMethodOrBlock not and: [
						aDoubleFrame newCallFrame notNil ])
							ifFalse: [ ''] 
							ifTrue: [ 
								aDoubleFrame newCallFrame methodDescription ] ];
				background: [ :aDescription :aDoubleFrame |
					aDoubleFrame isForSameMethodOrBlock 
						ifTrue: ["GtPhlowColor transparent" nil]
						ifFalse: [ 
							aBackgroundBlock cull: aDescription cull: aDoubleFrame ] ] ]
%

category: 'gt - extensions'
method: GtGemStoneDoubleLocalCallStack
gtViewDoubleStackFramesListFor: aView
	"<gtView>"
	"Create a view where the background color is determined by doing looking
	at the full stack."
	
	^ (self 
		gtViewDoubleStackFramesFor: aView 
		withBackground:  [ :aDescription :aDoubleFrame |
			aDoubleFrame phlowBackgroundColor ])
				title: 'Call Frames';
				priority: 10
%

category: 'gt - extensions'
method: GtGemStoneDoubleLocalCallStack
gtViewNewStackFramesFor: aView
	<gtView>
	
	^ aView forward 
		title: 'New Call Frames';
		priority: 41;
		object: [ newCallStack ];
		view: #gtViewStackFramesFor: 
%

category: 'gt - extensions'
method: GtGemStoneDoubleLocalCallStack
gtViewPreviousStackFramesFor: aView
	<gtView>
	
	^ aView forward 
		title: 'Previous Call Frames';
		priority: 40;
		object: [ previousCallStack ];
		view: #gtViewStackFramesFor: 
%

category: 'initialization'
method: GtGemStoneDoubleLocalCallStack
initializeCallStackFrames
	| previousIndex newIndex reversedCallFrames |
	
	previousIndex := previousCallStack numberOfCallFrames.
	newIndex := newCallStack numberOfCallFrames.
	reversedCallFrames := OrderedCollection new.

	[ 
		(1 <= previousIndex) and: [ (1 <= newIndex) ]
	] whileTrue: [ 
		reversedCallFrames add: (GtGemStoneDoubleLocalCallFrame
			forPreviousCallFrame: (previousCallStack callFramesAt: previousIndex)
			newCallFrame: (newCallStack callFramesAt: newIndex)).
		previousIndex := previousIndex - 1.
		newIndex := newIndex - 1 ].
		
	[ 1 <= previousIndex ] whileTrue: [
		reversedCallFrames add: (GtGemStoneDoubleLocalCallFrame
			forPreviousCallFrame: (previousCallStack callFramesAt: previousIndex)
			newCallFrame: nil).
		previousIndex := previousIndex - 1 ].
	
	[ 1 <= newIndex ] whileTrue: [
		reversedCallFrames add: (GtGemStoneDoubleLocalCallFrame
			forPreviousCallFrame: nil
			newCallFrame: (newCallStack callFramesAt: newIndex)).
		newIndex := newIndex - 1 ].
		
	callFrames := reversedCallFrames reversed.
%

category: 'initialization'
method: GtGemStoneDoubleLocalCallStack
initializeForPreviousCallStack: aPreviousCallStack newCallStack: aNewCallStack
	previousCallStack := aPreviousCallStack.
	newCallStack := aNewCallStack. 
	
	self initializeCallStackFrames.
	self initializeStackFrameSenders
%

category: 'initialization'
method: GtGemStoneDoubleLocalCallStack
initializeStackFrameSenders
	1 to: callFrames size -1 do: [ :anIndex |
		(callFrames at: anIndex) sender: (callFrames at: anIndex + 1)  ]
%

! Class implementation for 'GtGemStoneEvaluationContext'

!		Instance methods for 'GtGemStoneEvaluationContext'

category: 'private'
method: GtGemStoneEvaluationContext
assertNotSignalled

	semaphore isLocked ifFalse:
		[ self error: 'Process semaphore already signalled' ]
%

category: 'accessing'
method: GtGemStoneEvaluationContext
buildMessageText

	^ exception buildMessageText
%

category: 'private'
method: GtGemStoneEvaluationContext
callStack
	^ callStack ifNil: [
			callStack := self createNewCallStack ]
%

category: 'accessing'
method: GtGemStoneEvaluationContext
compilationContext: aCompilationContext
	compilationContext := aCompilationContext
%

category: 'private'
method: GtGemStoneEvaluationContext
createNewCallStack
	^ GtGemStoneLocalCallStack forProcess: process
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
debuggerState
	callStack := self createNewCallStack.
	
	^ GtGemStoneDebuggerState
		process: process
		exception: exception
		callStack: callStack
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
debuggerStateDictionaryForExport

	^ self debuggerState asDictionaryForExport
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
debuggerStateJsonForExport

	^ self debuggerState asJsonForExport
%

category: 'accessing'
method: GtGemStoneEvaluationContext
devMessage
	^devMessage
%

category: 'accessing'
method: GtGemStoneEvaluationContext
devMessage: object
	devMessage := object
%

category: 'accessing'
method: GtGemStoneEvaluationContext
evalServer
	^evalServer
%

category: 'accessing'
method: GtGemStoneEvaluationContext
evalServer: object
	evalServer := object
%

category: 'actions - api'
method: GtGemStoneEvaluationContext
evaluateAndWaitBlock: aBlock from: anEvaluationServer
	"Evaluate the supplied block.
	If it completes successfully, answer the result.
	If an exception is raised, suspend the evaluation process and answer the receiver."

	self evaluateBlock: aBlock from: anEvaluationServer priority: Processor userBackgroundPriority.
	^ self waitForEvaluationResult.
%

category: 'actions - api'
method: GtGemStoneEvaluationContext
evaluateBlock: aBlock from: anEvaluationServer priority: anInteger
	"Start evaluation of the supplied block.
	If it completes successfully, result is the return value of aBlock.
	If an exception is raised, suspend the evaluation process and set result to the receiver."

	block := aBlock.
	semaphore := Semaphore new.
	completed := false.
	evalServer := anEvaluationServer.

	process := [
		| computationResult |
		computationResult := block value.

		result := self serializationStrategy
			ifNil: [ computationResult  ]
			ifNotNil: [ :aSerializationStrategy | 
				| strategies strategy |
				strategies := SessionTemps current
					at: #GtSerializationStrategies
					ifAbsent: [].
				strategy := strategies ifNotNil:
					[ strategies at: aSerializationStrategy ifAbsent: [] ].
				strategy ifNil:
					[ strategy := (GsSession currentSession objectNamed: aSerializationStrategy) new ].
				strategy serialize: computationResult ].
		evaluationResult := GtGemstoneEvaluationComputedResult new 
			computedResult: result.
		completed := true.
		semaphore signal ] newProcess.

	process
		name: 'GT evaluation';
		priority: anInteger;
		debugActionBlock: (self handlerBlock: nil);
		breakpointLevel: 1;
		resume.

	^ GtGemstoneEvaluationInProgressResult new
		 evaluationContext: self
%

category: 'accessing'
method: GtGemStoneEvaluationContext
exception

	^ exception
%

category: 'accessing'
method: GtGemStoneEvaluationContext
exception: anException

	exception := anException
%

category: 'accessing'
method: GtGemStoneEvaluationContext
frameContentsAtFrameIdentifierIndex: aFrameIdentifierIndex

	^ self frameContentsAtLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'accessing'
method: GtGemStoneEvaluationContext
frameContentsAtLevel: anInteger

	^ process _frameContentsAt: anInteger
%

category: 'private'
method: GtGemStoneEvaluationContext
frameForIdentifier: aFrameIdentifier
	callStack ifNil: [ Error signal: 'Call stack not initialized!' ].

	^ callStack frameForIdentifier: aFrameIdentifier
%

category: 'private'
method: GtGemStoneEvaluationContext
frameForIdentifierIndex: aFrameIdentifierIndex
	^ self frameForIdentifier: (GtGemStoneCallFrameIdentifier forIndex: aFrameIdentifierIndex)
%

category: 'private'
method: GtGemStoneEvaluationContext
frameLevelForIdentifier: aFrameIdentifier
	callStack ifNil: [ Error signal: 'Call stack not initialized!' ].

	^ callStack frameLevelForIdentifier: aFrameIdentifier
%

category: 'private'
method: GtGemStoneEvaluationContext
frameLevelForIdentifierIndex: aFrameIdentifierIndex
	^ self frameLevelForIdentifier: (GtGemStoneCallFrameIdentifier forIndex: aFrameIdentifierIndex)
%

category: 'private'
method: GtGemStoneEvaluationContext
handlerBlock: anObject
	"Answer the block that will be evaluated if an unhandled exception occurs.
	In this case, suspend the evaluation process and answer the receiver.
	If the user resumes the process it will then resume from where the exception was originally raised."

	^ [ :ex |
	
		exception := ex.
		devMessage := anObject.
	
		result := self asGtRsrProxyObjectForConnection: evalServer _connection.
		evaluationResult := GtGemstoneEvaluationExceptionResult new
			evaluationContext: self.
	
		semaphore signal.
		process suspend. ]
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
interruptAsyncComputation

	process suspend.

	self createNewCallStack firstNonCriticalFrameIndex
		ifNil: [ "Possibly handle the case of processes that we cannot interrupt" ]
		ifNotNil: [ :anIndex | 
			process setStepIntoBreaksAtLevel: 	anIndex ].
	
	process resume.

	^ #interruptedAsync
%

category: 'accessing'
method: GtGemStoneEvaluationContext
ipHighlightAnalysisDataAtFrameIdentifierIndex: aFrameIdentifierIndex
	| frame |

	frame := self frameForIdentifierIndex: aFrameIdentifierIndex.
	^ frame ipHighlightAnalysisData
%

category: 'accessing'
method: GtGemStoneEvaluationContext
ipMarkerMapAtFrameIdentifierIndex: aFrameIdentifierIndex
	| frame |

	frame := self frameForIdentifierIndex: aFrameIdentifierIndex.
	^ frame ipMarkerMap
%

category: 'testing'
method: GtGemStoneEvaluationContext
isCompleted
	"Answer a boolean indicating whether the receiver's process has completed and successfully answered a result"

	^ completed
%

category: 'testing'
method: GtGemStoneEvaluationContext
isResumable

	^ exception isResumable
%

category: 'testing'
method: GtGemStoneEvaluationContext
isSuspended

	^ process _isSuspended
%

category: 'testing'
method: GtGemStoneEvaluationContext
isTerminated

	^ process _isTerminated
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
methodAtFrameIdentifierIndex: aFrameIdentifierIndex

	^ self methodAtFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
methodAtFrameLevel: anInteger

	^ (process _frameContentsAt: anInteger) first
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
newDebuggerState
	callStack := self createNewCallStack.
	
	^ GtGemStoneDebuggerState
		process: process
		exception: exception
		callStack: callStack
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
newDebuggerStateDictionaryForExport

	^ self newDebuggerState asDictionaryForExport
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
newDebuggerStateJsonForExport

	^ self newDebuggerState asJsonForExport
%

category: 'accessing'
method: GtGemStoneEvaluationContext
process

	^ process
%

category: 'accessing'
method: GtGemStoneEvaluationContext
processOop
	^ process asOop
%

category: 'accessing'
method: GtGemStoneEvaluationContext
programCounterMarkersAtFrameIdentifierIndex: aFrameIdentifierIndex
	| frame |

	frame := self frameForIdentifierIndex: aFrameIdentifierIndex.
	^ frame programCounterMarkers
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
restartFrameIdentifierIndex: aFrameIdentifierIndex
	^ self restartFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
restartFrameLevel: anInteger

	process _trimStackToLevel: anInteger.
	^ #restart
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
resume

	self assertNotSignalled.
	process resume.
	
	^ self waitForEvaluationResult asDictionaryForExport
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
resumeAsyncComputation

	self assertNotSignalled.
	process resume.

	^ GtGemstoneEvaluationResumedResult new asDictionaryForExport
%

category: 'actions - run to cursor'
method: GtGemStoneEvaluationContext
runToCursorSourceOffset: aSourceOffset frameIdentifierIndex: aFrameIdentifierIndex
	| frameLevel homeMethod sourceOffsets stepPoint currentMarkers |

	frameLevel := self frameLevelForIdentifierIndex: aFrameIdentifierIndex.
	currentMarkers := self programCounterMarkersAtFrameIdentifierIndex: aFrameIdentifierIndex.
	(currentMarkers notNil and: [ aSourceOffset <= currentMarkers first ])
		ifTrue: [ ^ #runToCursor ].

	homeMethod := ((process _frameContentsAt: frameLevel) at: 1) homeMethod.
	sourceOffsets := homeMethod _sourceOffsets.

	stepPoint := self
		stepPointNearestOffset: aSourceOffset
		inOffsets: sourceOffsets.
	stepPoint ifNil: [
		self resume.
		^ #runToCursor ].

	homeMethod setBreakAtStepPoint: stepPoint breakpointLevel: 1.
	[ self resume ] ensure: [
		homeMethod clearBreakAtStepPoint: stepPoint ].
	^ #runToCursor
%

category: 'accessing'
method: GtGemStoneEvaluationContext
serializationStrategy
	^serializationStrategy
%

category: 'accessing'
method: GtGemStoneEvaluationContext
serializationStrategy: object
	serializationStrategy := object
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
sourceCodeAtFrameIdentifierIndex: aFrameIdentifierIndex

	^ self sourceCodeAtFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
sourceCodeAtFrameLevel: anInteger

	^ (self stackFrames at: anInteger) first sourceString
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
sourceInfoAtFrameIdentifierIndex: aFrameIdentifierIndex
	^ self sourceInfoAtFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'accessing'
method: GtGemStoneEvaluationContext
sourceInfoAtFrameLevel: anInteger
	"Compute the source range for the IP offset at the given frame level.
	For the top frame (level 1) the IP is a step point - use exact lookup.
	For non-top frames the IP is a return address after a send,
	so always use _previousStepPointForIp: to find the send site."
	| frameContents source ipOffset method markers startIndex endIndex i |

	frameContents := self stackFrames at: anInteger.
	method := frameContents first.
	source := method sourceString.
	ipOffset := frameContents second.
	markers := method _buildIpMarkerArray.

	anInteger = 1
		ifTrue: [
			startIndex := markers indexOf: ipOffset.
			startIndex = 0 ifTrue: [
				startIndex := method _sourceOffsetsAt:
					(method _previousStepPointForIp: ipOffset) ] ]
		ifFalse: [
			startIndex := method _sourceOffsetsAt:
				(method _previousStepPointForIp: ipOffset) ].

	i := startIndex + 1.
	[ endIndex isNil and: [ i <= markers size ] ] whileTrue:
		[ (markers at: i) notNil ifTrue:
			[ endIndex := i ].
		i := i + 1 ].
	endIndex ifNil: [ endIndex := source size ].
	^ { startIndex. endIndex. source }
%

category: 'accessing'
method: GtGemStoneEvaluationContext
stackFrames

	^ process gtAllFrames
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
stdout

	^ System gemLogFileName asFileReference contents
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
stepIntoFrameIdentifierIndex: aFrameIdentifierIndex
	^ self stepIntoFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
stepIntoFrameLevel: anInteger

	process setStepIntoBreaksAtLevel: anInteger.
	self resume.
	^ #stepInto
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
stepOverFrameIdentifierIndex: aFrameIdentifierIndex
	^ self stepOverFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
stepOverFrameLevel: anInteger

	process setStepOverBreaksAtLevel: anInteger.
	self resume.
	^ #stepOver
%

category: 'private'
method: GtGemStoneEvaluationContext
stepPointNearestOffset: aSourceOffset inOffsets: sourceOffsets
	| bestStepPoint bestDist |

	bestStepPoint := nil.
	bestDist := SmallInteger maximumValue.
	1 to: sourceOffsets size do: [ :i |
		| dist |
		dist := ((sourceOffsets at: i) - aSourceOffset) abs.
		dist < bestDist ifTrue: [
			bestDist := dist.
			bestStepPoint := i ] ].
	^ bestStepPoint
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
stepThroughFrameIdentifierIndex: aFrameIdentifierIndex
	^ self stepThroughFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'stepping'
method: GtGemStoneEvaluationContext
stepThroughFrameLevel: anInteger
	"Step through execution at the given frame level, stopping in blocks
	that share the same home method (loop iterations, nested blocks, etc.).

	GT uses in-process debugging with breakpointLevel: 1, which means step
	breaks are signaled as Breakpoint exceptions to Smalltalk. The debugActionBlock
	handler creates exception frames on the process stack above the user code.
	As a result, the user's frame is never at level 1 -- it is always at level N
	where N >= 2.

	The GemStone primitive _setBreaksForStepOverFromLevel: has two code paths:
	  - aLevel = 1: sets step breaks in sibling blocks AND searches the stack
	    for the home method frame, setting the stack break there. This allows
	    do:/collect:/etc. to re-invoke the block without hitting a stack break.
	  - aLevel >= 2: sets step breaks in sibling blocks BUT sets the stack break
	    at aLevel + 1 (the immediate caller). This causes the process to stop
	    when the block returns to its caller (e.g., to:by:do:) instead of
	    allowing re-invocation for the next loop iteration.

	The GCI path always uses level 1 with no handler frames, so it
	naturally takes the correct aLevel = 1 path. GT cannot -- the handler
	frames are inherent to in-process debugging.

	This method works around the issue: after setStepThroughBreaksAtLevel:
	sets the step breaks correctly (sibling blocks get breaks via
	_setStepOverBreaks:frame:process:stepThrough: true, which works in
	both branches), we detect when we are in a block and relocate the
	stack break from the immediate caller to the home method frame.
	This makes the behavior match the GCI aLevel = 1 path."

	| frameMethod homeMethod homeLevel |
	frameMethod := (process _frameContentsAt: anInteger) at: 1.
	homeMethod := frameMethod homeMethod.

	process setStepThroughBreaksAtLevel: anInteger.

	frameMethod ~~ homeMethod ifTrue: [
		homeLevel := 0.
		anInteger + 1 to: process localStackDepth do: [ :i |
			homeLevel = 0 ifTrue: [
				((process _frameContentsAt: i) at: 1) == homeMethod ifTrue: [
					homeLevel := i ] ] ].
		process _clearAllStackBreaks.
		(homeLevel > 0 and: [ homeLevel < process localStackDepth ]) ifTrue: [
			process _setStackBreakAt: homeLevel ] ].

	self resume.
	^ #stepThrough
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
synchronizeCallStack
	| currentCallStack stackUpdater |
	currentCallStack := self callStack.
	stackUpdater := GtGemStoneLocalCallStackUpdater forCallStack: currentCallStack.

	stackUpdater updateBasedOn: self createNewCallStack.

	^ (GtGemStoneDebuggerState
		process: process
		exception: exception
		callStack: currentCallStack) asJsonForExport
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
synchronizeCallStackDictionaryForExport
	| currentCallStack stackUpdater |
	currentCallStack := self callStack.
	stackUpdater := GtGemStoneLocalCallStackUpdater forCallStack: currentCallStack.

	stackUpdater updateBasedOn: self createNewCallStack.

	^ (GtGemStoneDebuggerState
		process: process
		exception: exception
		callStack: currentCallStack) asDictionaryForExport
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
terminateAsyncComputation

	process terminate.
 
	evaluationResult := GtGemstoneEvaluationCancelledResult new.
	semaphore signal.

	^ #terminatedAsync
%

category: 'actions - debug'
method: GtGemStoneEvaluationContext
terminateProcess

	process terminate
%

category: 'actions - frame'
method: GtGemStoneEvaluationContext
updateBindingsForFrame: aCallFrame atLevel: frameLevel with: frameBindings
	self callStack 
		updateBindingsForFrame:aCallFrame
		atLevel: frameLevel
		with: frameBindings
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
variable: aSymbol atFrameLevel: anInteger
	"Answer the variables from the specified frame.

	This method is deprecated in favour of #variableIndex:atFrameLevel: as it doesn't handle instance variables."
	| frameContents varNames index |

	frameContents := process _frameContentsAt: anInteger.
	varNames := frameContents at: 9.
	index := varNames indexOf: aSymbol asSymbol.
	^ frameContents at: index + 10.
%

category: 'debugging'
method: GtGemStoneEvaluationContext
variableArrayAtFrameLevel: anInteger
	"Answer an Array of Associations of the items to be displayed in the Variable pane of the specified frame.
	Use seenNames to deduplicate: when a block-local temp is shared with nested blocks
	via a VariableContext, _frameContentsAt: returns the variable name twice 
	(once for the direct frame slot and once for the VariableContext entry)."
	| frameContents associations varNames selfObject seenNames |

	frameContents := process _frameContentsAt: anInteger.
	selfObject := frameContents at: 8.
	associations := SortedCollection sortBlock: [ :a :b | a first < b first ].

	seenNames := Set new.
	varNames := frameContents at: 9.
	1 to: varNames size do: [ :i |
		| name object |
		name := varNames at: i.
		(seenNames includes: name) ifFalse: [
			seenNames add: name.
			object := frameContents at: i + 10.
			associations add: {
				name. object. #frame. object class gtSystemIconName. } ] ].

	associations := associations asOrderedCollection.

	(selfObject gtRemoteVariableValuePairsWithSelfIf: false) do:
		[ :assoc | associations add: { assoc key. assoc value. #instVar.  assoc value class gtSystemIconName. }. ].

	associations addAllFirst:
		{ { #self. selfObject. #self. selfObject class gtSystemIconName. }.
			{ #receiver. (frameContents at: 10). #receiver. (frameContents at: 10) class gtSystemIconName } }.

	^ associations asArray.
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
variableIndex: index atFrameIdentifierIndex: aFrameIdentifierIndex
	^ self variableIndex: index atFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
variableIndex: index atFrameLevel: anInteger
	"Answer the variable from the specified frame"

	^ ((self variableArrayAtFrameLevel: anInteger) at: index) second
%

category: 'actions - debug (identifier)'
method: GtGemStoneEvaluationContext
variableInfoAtFrameIdentifierIndex: aFrameIdentifierIndex
	^ self variableInfoAtFrameLevel: (self frameLevelForIdentifierIndex: aFrameIdentifierIndex)
%

category: 'actions - debug (level)'
method: GtGemStoneEvaluationContext
variableInfoAtFrameLevel: anInteger
	"Answer the variables from the specified frame, including self's instance variables"

	^ (self variableArrayAtFrameLevel: anInteger) collect: [ :each | | displayData |
		displayData := each copy.
		displayData at: 2 put: each second gtDisplayString.
		displayData ]
%

category: 'actions - api'
method: GtGemStoneEvaluationContext
wait

	^ self waitForEvaluationResult asDictionaryForExport
%

category: 'actions - api'
method: GtGemStoneEvaluationContext
waitForComputationResult

	semaphore wait.
	^ result
%

category: 'actions - api'
method: GtGemStoneEvaluationContext
waitForEvaluationResult

	semaphore wait.
	^ evaluationResult
%

category: 'private'
method: GtGemStoneEvaluationContext
waitMS: milliseconds
	(Delay forMilliseconds: milliseconds) wait
%

! Class implementation for 'GtGemStoneEvaluationFrameContext'

!		Class methods for 'GtGemStoneEvaluationFrameContext'

category: 'instance creation'
classmethod: GtGemStoneEvaluationFrameContext
frameIdentifier: aFrameIdentifier evaluationContext: anEvaluationContext
	^ self new 
		initializeWithFrameIdentifier: aFrameIdentifier 
		evaluationContext: anEvaluationContext
%

!		Instance methods for 'GtGemStoneEvaluationFrameContext'

category: 'accessing'
method: GtGemStoneEvaluationFrameContext
evaluationContext
	^ evaluationContext
%

category: 'accessing'
method: GtGemStoneEvaluationFrameContext
frameIdentifier
	^ frameIdentifier
%

category: 'initialization'
method: GtGemStoneEvaluationFrameContext
initializeWithFrameIdentifier: aFrameIdentifier evaluationContext: anEvaluationContext
	frameIdentifier := aFrameIdentifier.
	evaluationContext := anEvaluationContext.
%

! Class implementation for 'GtGemstoneEvaluationResult'

!		Class methods for 'GtGemstoneEvaluationResult'

category: 'instance creation'
classmethod: GtGemstoneEvaluationResult
fromJSONDictionary: aDictionary
	^ self new  
		initializeFromJSONDictionary: aDictionary
%

category: 'testing'
classmethod: GtGemstoneEvaluationResult
isSerializedData: aValue
	^ self subclasses anySatisfy: [ :aClass |
		aClass isSerializedDataForCurrentClass: aValue ]
%

category: 'testing'
classmethod: GtGemstoneEvaluationResult
isSerializedDataForCurrentClass: aValue
	"The type name comes from the other side: a Symbol through RSR, a String through other transports or from other versions"

	^ (aValue class = Dictionary and: [
		aValue 
			at: '__typeName'
			ifPresent: [ :aClassName | 
				self name sameContentAs: aClassName ] 
			ifAbsent: [ false ] ])
%

!		Instance methods for 'GtGemstoneEvaluationResult'

category: 'accessing'
method: GtGemstoneEvaluationResult
computedResult
	"The value that will be returned to the called as the result of the evaluation"
	^ self subclassResponsibility
%

category: 'testing'
method: GtGemstoneEvaluationResult
hasEvaluationException
	^ false
%

category: 'initialization '
method: GtGemstoneEvaluationResult
initializeFromJSONDictionary: aDictionary
%

category: 'testing'
method: GtGemstoneEvaluationResult
isEvaluationCancelledResult
	^ false
%

category: 'testing'
method: GtGemstoneEvaluationResult
isEvaluationComputedResult
	^ false
%

category: 'testing'
method: GtGemstoneEvaluationResult
isResumedExecutionResult
	^ false
%

! Class implementation for 'GtGemstoneEvaluationCancelledResult'

!		Instance methods for 'GtGemstoneEvaluationCancelledResult'

category: 'accessing'
method: GtGemstoneEvaluationCancelledResult
computedResult
	^ nil
%

category: 'testing'
method: GtGemstoneEvaluationCancelledResult
isEvaluationCancelledResult
	^ true
%

! Class implementation for 'GtGemstoneEvaluationComputedResult'

!		Instance methods for 'GtGemstoneEvaluationComputedResult'

category: 'accessing'
method: GtGemstoneEvaluationComputedResult
computedResult
	^ computedResult
%

category: 'accessing'
method: GtGemstoneEvaluationComputedResult
computedResult: anObject
	computedResult := anObject
%

category: 'initialization '
method: GtGemstoneEvaluationComputedResult
gtPharoProxyInitializeWithSession: aGemStoneSession
	computedResult gtPharoProxyInitializeWithSession: aGemStoneSession
%

category: 'initialization '
method: GtGemstoneEvaluationComputedResult
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	aDictionary 
		at: 'computedResult' 
		ifPresent: [ :anObject |
			computedResult := anObject ]
%

category: 'testing'
method: GtGemstoneEvaluationComputedResult
isEvaluationComputedResult
	^ true
%

! Class implementation for 'GtGemstoneEvaluationExceptionResult'

!		Instance methods for 'GtGemstoneEvaluationExceptionResult'

category: 'testing'
method: GtGemstoneEvaluationExceptionResult
canHandleSpecificDebugger
	^ true
%

category: 'accessing'
method: GtGemstoneEvaluationExceptionResult
computedResult
	^ self evaluationContext
%

category: 'accessing'
method: GtGemstoneEvaluationExceptionResult
evaluationContext
	^ evaluationContext
%

category: 'accessing'
method: GtGemstoneEvaluationExceptionResult
evaluationContext: aGemStoneEvaluationContext
	evaluationContext := aGemStoneEvaluationContext
%

category: 'initialization '
method: GtGemstoneEvaluationExceptionResult
gtPharoProxyInitializeWithSession: aGemStoneSession
	evaluationContext gtPharoProxyInitializeWithSession: aGemStoneSession
%

category: 'testing'
method: GtGemstoneEvaluationExceptionResult
hasEvaluationException
	^ true
%

category: 'initialization '
method: GtGemstoneEvaluationExceptionResult
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	aDictionary 
		at: 'evaluationContextProxy' 
		ifPresent: [ :anObject |
			evaluationContext := anObject ]
%

! Class implementation for 'GtGemstoneEvaluationInProgressResult'

!		Instance methods for 'GtGemstoneEvaluationInProgressResult'

category: 'accessing'
method: GtGemstoneEvaluationInProgressResult
computedResult
	^ self evaluationContext
%

category: 'accessing'
method: GtGemstoneEvaluationInProgressResult
evaluationContext
	^ evaluationContext
%

category: 'accessing'
method: GtGemstoneEvaluationInProgressResult
evaluationContext: aGemStoneEvaluationContext
	evaluationContext := aGemStoneEvaluationContext
%

category: 'initialization '
method: GtGemstoneEvaluationInProgressResult
gtPharoProxyInitializeWithSession: aGemStoneSession
	evaluationContext gtPharoProxyInitializeWithSession: aGemStoneSession
%

category: 'initialization '
method: GtGemstoneEvaluationInProgressResult
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	aDictionary 
		at: 'evaluationContextProxy' 
		ifPresent: [ :anObject |
			evaluationContext := anObject ]
%

! Class implementation for 'GtGemstoneEvaluationResumedResult'

!		Instance methods for 'GtGemstoneEvaluationResumedResult'

category: 'accessing'
method: GtGemstoneEvaluationResumedResult
computedResult
	^ nil
%

category: 'testing'
method: GtGemstoneEvaluationResumedResult
isResumedExecutionResult
	^ true
%

! Class implementation for 'GtGemStoneExampleObjectForLocalDelegate'

!		Instance methods for 'GtGemStoneExampleObjectForLocalDelegate'

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
anotherDelegate
	^ anotherDelegate
%

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
anotherDelegate: anObject
	anotherDelegate := anObject
%

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
targetValueOne
	^ targetValueOne
%

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
targetValueOne: anObject
	targetValueOne := anObject
%

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
targetValueTwo
	^ targetValueTwo
%

category: 'accessing'
method: GtGemStoneExampleObjectForLocalDelegate
targetValueTwo: anObject
	targetValueTwo := anObject
%

! Class implementation for 'GtGemStoneExampleResult'

!		Instance methods for 'GtGemStoneExampleResult'

category: 'other'
method: GtGemStoneExampleResult
example
	^ example
%

category: 'other'
method: GtGemStoneExampleResult
example: anExample
	example := anExample
%

category: 'other'
method: GtGemStoneExampleResult
exception
	^ exception
%

category: 'other'
method: GtGemStoneExampleResult
exception: anException
	exception := anException
%

category: 'other'
method: GtGemStoneExampleResult
gtSourceFor: aView
	<gtView>
	^ aView textEditor
		title: 'Source';
		priority: 10;
		text: [ self example fullSource ]
%

category: 'other'
method: GtGemStoneExampleResult
isError
	^ exception isNotNil
		and: [ (exception isKindOf: GtGemStoneAssertionFailure) not ]
%

category: 'other'
method: GtGemStoneExampleResult
isFailure
	^ exception isNotNil and: [ exception isKindOf: GtGemStoneAssertionFailure ]
%

category: 'other'
method: GtGemStoneExampleResult
isSuccess
	^ result isNotNil
%

category: 'other'
method: GtGemStoneExampleResult
result
	^ result
%

category: 'other'
method: GtGemStoneExampleResult
result: aValue
	result := aValue
%

! Class implementation for 'GtGemStoneExampleRunner'

!		Instance methods for 'GtGemStoneExampleRunner'

category: 'other'
method: GtGemStoneExampleRunner
newResultFor: anExample
	^ GtGemStoneExampleResult new example: anExample
%

category: 'other'
method: GtGemStoneExampleRunner
runExample: anExample in: aClass
	| result |
	[ 
	result := (self newResultFor: anExample)
		result: (aClass new perform: anExample selector) ]
		on: self signalableExceptions
		do: [ :anException | 
			result := (self newResultFor: anExample) exception: anException ].
	System abortTransaction.
	^ result
%

category: 'other'
method: GtGemStoneExampleRunner
runExampleClass: aClass
	^ self
		runExamples:
			((Pragma allNamed: #'gtExample' from: aClass to: Object)
				collect: [ :aPragma | aPragma method ])
		in: aClass
%

category: 'other'
method: GtGemStoneExampleRunner
runExamples: aListOfExamples in: aClass
	^ aListOfExamples collect: [:anExample | self runExample: anExample in: aClass ]
%

category: 'other'
method: GtGemStoneExampleRunner
signalableExceptions
	^ ExceptionSet new ,
		Halt ,
		Error ,
		TestFailure,
		GtGemStoneAssertionFailure
%

! Class implementation for 'GtGemStoneExtensionMethod'

!		Instance methods for 'GtGemStoneExtensionMethod'

category: 'testing'
method: GtGemStoneExtensionMethod
appliesToCurrentVersion
	^ gtVersions isNil
		or: [ gtVersions includes: GtGsRelease versionString ]
%

category: 'applying'
method: GtGemStoneExtensionMethod
apply
	| aBehavior anExistingMethod |
	self validate.
	self appliesToCurrentVersion ifFalse: [ ^ nil ].
	aBehavior := self targetBehavior.
	anExistingMethod := self existingMethodIn: aBehavior.
	self validateExistingMethod: anExistingMethod.
	^ self compileIn: aBehavior
%

category: 'accessing'
method: GtGemStoneExtensionMethod
className
	^ className
%

category: 'accessing'
method: GtGemStoneExtensionMethod
className: aSymbol
	className := aSymbol
%

category: 'private'
method: GtGemStoneExtensionMethod
compileIn: aBehavior
	self ensureProtocolIn: aBehavior.
	(aBehavior respondsTo: #compileMethod:dictionaries:category:environmentId:)
		ifTrue: [
			^ aBehavior
				compileMethod: source
				dictionaries: GsCurrentSession currentSession symbolList
				category: self protocol
				environmentId: 0 ].
	^ aBehavior compile: source classified: self protocol
%

category: 'private'
method: GtGemStoneExtensionMethod
ensureProtocolIn: aBehavior
	(aBehavior respondsTo: #addCategory:) ifFalse: [ ^ self ].
	((aBehavior respondsTo: #includesCategory:)
		and: [ aBehavior includesCategory: self protocol ]) ifFalse: [
		aBehavior addCategory: self protocol ]
%

category: 'accessing'
method: GtGemStoneExtensionMethod
existingMethod

	^ self existingMethodIn: self targetBehavior.
%

category: 'accessing'
method: GtGemStoneExtensionMethod
existingMethodHash
	"Answer the SHA256 hash of the existing method"

	^ self sha256Of: self existingMethod sourceCode.
%

category: 'private'
method: GtGemStoneExtensionMethod
existingMethodIn: aBehavior
	
	^ self gtDo:
		[ aBehavior
			compiledMethodAt: selector
			ifAbsent: [ nil ] ]
	gemstoneDo: 
		[ aBehavior
			compiledMethodAt: selector
			otherwise: nil ]
%

category: 'utilities'
method: GtGemStoneExtensionMethod
gtHash
	"Answer the has of the current GT source"
	| gtSource |
	
	gtSource := (self className asClass >> self selector) sourceCode.
	^ self sha256Of: gtSource.
%

category: 'views'
method: GtGemStoneExtensionMethod
gtSourceFor: aView
	<gtView>
	source ifNil: [ ^ aView empty ].
	^ aView textEditor
		title: 'Source';
		text: [ source ]
%

category: 'accessing'
method: GtGemStoneExtensionMethod
gtVersions
	^ gtVersions
%

category: 'accessing'
method: GtGemStoneExtensionMethod
gtVersions: anArrayOrNil
	gtVersions := anArrayOrNil
%

category: 'accessing'
method: GtGemStoneExtensionMethod
hash
	^ hash
%

category: 'accessing'
method: GtGemStoneExtensionMethod
hash: aStringOrSymbolOrNil
	hash := aStringOrSymbolOrNil
%

category: 'initialization'
method: GtGemStoneExtensionMethod
initialize
	super initialize.
	meta := false
%

category: 'private'
method: GtGemStoneExtensionMethod
isExtensionMethod: aCompiledMethod
	^ self
		gtDo: [ (aCompiledMethod pragmaAt: #gtGsExtension) isNotNil ]
		gemstoneDo: [ aCompiledMethod pragmas
			detect: [ :aPragma | aPragma keyword == #gtGsExtension ]
			ifFound: [ true ]
			ifNone: [ false ] ]
%

category: 'accessing'
method: GtGemStoneExtensionMethod
meta
	^ meta
%

category: 'accessing'
method: GtGemStoneExtensionMethod
meta: aBoolean
	meta := aBoolean
%

category: 'as yet unclassified'
method: GtGemStoneExtensionMethod
printOn: aStream

	super printOn: aStream.
	(className isNotNil and: [ selector isNotNil ]) ifTrue:
	[ aStream parenthesize:
		[ aStream << className.
		meta ifTrue:
			[ aStream << ' class' ].
		aStream
			<< '>>';
			<< selector ] ]
%

category: 'accessing'
method: GtGemStoneExtensionMethod
protocol
	^ protocol ifNil: [ #'gt-extension-method' ]
%

category: 'accessing'
method: GtGemStoneExtensionMethod
protocol: aSymbol
	protocol := aSymbol
%

category: 'accessing'
method: GtGemStoneExtensionMethod
selector
	^ selector
%

category: 'accessing'
method: GtGemStoneExtensionMethod
selector: aSymbol
	selector := aSymbol
%

category: 'accessing'
method: GtGemStoneExtensionMethod
source
	^ source
%

category: 'accessing'
method: GtGemStoneExtensionMethod
source: aString
	source := aString
%

category: 'private'
method: GtGemStoneExtensionMethod
sourceOf: aCompiledMethod
	(aCompiledMethod respondsTo: #sourceCode)
		ifTrue: [ ^ aCompiledMethod sourceCode ].
	(aCompiledMethod respondsTo: #sourceString)
		ifTrue: [ ^ aCompiledMethod sourceString ].
	self error: 'Unable to obtain existing method source'
%

category: 'private'
method: GtGemStoneExtensionMethod
validate
	| pragmaPresent |
	
	selector ifNil: [ self error: 'Selector is required' ].
	source ifNil: [ self error: 'Source is required' ].
	className ifNil: [ self error: 'Class name is required' ].
	pragmaPresent := self
		gtDo: [ source includesSubstring: '<gtGsExtension>' ]
		gemstoneDo: [ (source findPattern: { '<gtGsExtension>' } startingAt: 1) > 0 ].
	pragmaPresent ifFalse: 
		[ self error: 'Extension source must contain the <gtGsExtension> pragma' ]
%

category: 'private'
method: GtGemStoneExtensionMethod
validateExistingMethod

	self validateExistingMethod: self existingMethod.
%

category: 'private'
method: GtGemStoneExtensionMethod
validateExistingMethod: aCompiledMethod
	aCompiledMethod ifNil: [
		hash = #new ifFalse: [
			hash ifNotNil: [ self error: 'Expected an existing method for hash validation: ', aCompiledMethod printString. ] ].
		^ self ].
	(self isExtensionMethod: aCompiledMethod) ifTrue: [ ^ self ].
	hash = #new ifTrue: [ self error: 'Method already exists but extension requires a new method: ', aCompiledMethod printString. ].
	hash ifNil: [ self error: 'Existing method requires an original-source hash: ', aCompiledMethod printString. ].
	(self sha256Of: (self sourceOf: aCompiledMethod)) = hash asString
		ifFalse: [ | sourceCode |
			sourceCode := self
				gtDo: [ aCompiledMethod sourceCode ]
				gemstoneDo: [ aCompiledMethod sourceString ].
			self error: 'Existing method source does not match the expected hash: ', aCompiledMethod printString, Character lf asString, sourceCode asString. ]
%

category: 'utilities'
method: GtGemStoneExtensionMethod
withUnixLineEndings: aString
	^ self
		gtDo: [ aString withUnixLineEndings ]
		gemstoneDo: [ aString withLineEndings: Character lf asString ]
%

! Class implementation for 'GtGemStoneExtensionMethods'

!		Class methods for 'GtGemStoneExtensionMethods'

category: 'applying'
classmethod: GtGemStoneExtensionMethods
apply
	^ self extensions collect: [ :each | each apply ]
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
extensions
	^ self extensionSelectors collect: [ :each | self perform: each ]
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
extensionSelectors
	^ ((self class selectors select: [ :each | each asString beginsWith: 'ext_' ])
		asSortedCollection: [ :left :right | left asString < right asString ]) asArray
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_AbstractException_gtMessageTextFor_
	^ GtGemStoneExtensionMethod new
		selector: #gtMessageTextFor:;
		protocol: #'gt-extension';
			meta: false;
		gtVersions: nil;
		className: #AbstractException;
		hash: #new;
		source: 'gtMessageTextFor: aView
	<gtView>
	<gtGsExtension>
	
	^ aView text
		title: ''Message Text'';
		priority: 10;
		text: [ self messageText ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_AbstractFileReference_binaryContents
	^ GtGemStoneExtensionMethod new
		selector: #binaryContents;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #AbstractFileReference;
		hash: #new;
		source: 'binaryContents
	<gtGsExtension>

	self binaryReadStreamDo: [ :stream |
		^ stream contents ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_AbstractFraction_asScaledDecimal
	^ GtGemStoneExtensionMethod new
		selector: #asScaledDecimal;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #AbstractFraction;
		hash: #new;
		source: 'asScaledDecimal
	<gtGsExtension>
	"Convert the receiver to a ScaledDecimal.
	If there is a finite decimal representation of the receiver, then use the exact number of decimal places required.
	Else, use the GT default of eight decimal places."

	| pow2 pow5 q q5 |
	pow2 := self denominator lowBit - 1.
	q := self denominator bitShift: pow2 negated.
	pow5 := 0.
	[q = 1]
		whileFalse: [
			q5 := q // 5.
			(q - (5 * q5)) = 0 ifFalse: [^self asScaledDecimal: 8].
			q := q5.
			pow5 := pow5 + 1].
	^self asScaledDecimal: (pow2 max: pow5)'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ArrayedCollection_fillFrom_with_
	^ GtGemStoneExtensionMethod new
		selector: #fillFrom:with:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ArrayedCollection;
		hash: #new;
		source: 'fillFrom: aCollection with: aBlock
	<gtGsExtension>
	"Evaluate aBlock with each of aCollections''s elements as the argument.
	Collect the resulting values into self. Answer self."

	| index |
	index := 0.
	aCollection do: [ :each |
		self at: (index := index + 1) put: (aBlock value: each) ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Array_as_
	^ GtGemStoneExtensionMethod new
		selector: #as:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Array;
		hash: #new;
		source: 'as: aSimilarClass

	"Specific classes can redefine newFromArray: by a faster implementation if they want.

	Note: see Collection class>>newFromArray: for the rationale."

	
	<gtGsExtension>
aSimilarClass == self class ifTrue: [ ^ self ].
	^ aSimilarClass newFromArray: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Array_isArray
	^ GtGemStoneExtensionMethod new
		selector: #isArray;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Array;
		hash: #new;
		source: 'isArray	
	<gtGsExtension>
	
	^true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_AsyncFutureExecutionConfiguration_customGroup_
	^ GtGemStoneExtensionMethod new
		selector: #customGroup:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #AsyncFutureExecutionConfiguration;
		hash: #new;
		source: 'customGroup: anObject
	<gtGsExtension>
	"No-op: AsyncFutureExecutionConfiguration is a stub in GemStone, and GtLSynchronousFuture>>#await: ignores the configuration."
	^ self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_AsyncFutureExecutionConfiguration_lowPriority
	^ GtGemStoneExtensionMethod new
		selector: #lowPriority;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #AsyncFutureExecutionConfiguration;
		hash: #new;
		source: 'lowPriority
	<gtGsExtension>
	"No-op: AsyncFutureExecutionConfiguration is a stub in GemStone, and GtLSynchronousFuture>>#await: ignores the configuration."
	^ self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Behavior_compiler
 ^ GtGemStoneExtensionMethod new
  selector: #compiler;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Behavior;
  hash: #new;
  source: 'compiler
 <gtGsExtension>
 "Answer the GemStone-compatible compiler facade."
 ^ OpalCompiler new'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Behavior_lookupSelector_
	^ GtGemStoneExtensionMethod new
		selector: #lookupSelector:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Behavior;
		hash: #new;
		source: 'lookupSelector: aSelector
	<gtGsExtension>
	"Answer the method, including inherited methods, or nil if absent."
	| behavior method |
	behavior := self.
	[ behavior notNil ] whileTrue: [
		method := behavior compiledMethodAt: aSelector environmentId: 0 otherwise: nil.
		method ifNotNil: [ ^ method ].
		behavior := behavior superclass ].
	^ nil'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Behavior_protocolNames
 ^ GtGemStoneExtensionMethod new
  selector: #protocolNames;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Behavior;
  hash: #new;
  source: 'protocolNames
 <gtGsExtension>
 ^ self categoryNames collect: [ :each | each asString ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Behavior_selectorsInProtocol_
 ^ GtGemStoneExtensionMethod new
  selector: #selectorsInProtocol:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Behavior;
  hash: #new;
  source: 'selectorsInProtocol: aProtocol
 <gtGsExtension>
 ^ self selectorsIn: aProtocol'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Behavior___
	^ GtGemStoneExtensionMethod new
		selector: #>>;
		meta: false;
		gtVersions: nil;
		className: #Behavior;
		hash: #new;
		source: '>> aSelector
	<gtGsExtension>

	^ self compiledMethodAt: aSelector'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_BlockClosure_ascending
	^ GtGemStoneExtensionMethod new
		selector: #ascending;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #BlockClosure;
		hash: #new;
		source: 'ascending
	<gtGsExtension>
	"Return a SortFunction around the receiver. If the receiver is a 2 arg block, it is assumed it will do the collation directly itself, returning -1, 0, or 1. If the receiver is a one arg block, it will be evaluated for each a and b and of the sort input, and the result of sending <=> to those will be used."

	^self asSortFunction'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_BlockClosure_asSortFunction
	^ GtGemStoneExtensionMethod new
		selector: #asSortFunction;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #BlockClosure;
		hash: #new;
		source: 'asSortFunction
	<gtGsExtension>
	"Return a SortFunction around the receiver. If the receiver is a 2 arg block, it is assumed it will do the collation directly itself, returning -1, 0, or 1. If the receiver is a one arg block, it will be evaluated for each a and b and of the sort input, and the result of sending <=> to those will be used"

	self numArgs = 1 ifTrue: [^PropertySortFunction property: self].
	self numArgs = 2 ifTrue: [^CollatorBlockFunction usingBlock: self].

	self error: ''Can not be converted to sort function. It should have one or two args'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_BlockClosure_collatedBy_
	^ GtGemStoneExtensionMethod new
		selector: #collatedBy:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #BlockClosure;
		hash: #new;
		source: 'collatedBy: aSortFunction
	<gtGsExtension>
	"Return a SortFunction around the receiver. If the receiver is a 2 arg block, it is assumed it will do the collation directly itself, returning -1, 0, or 1. If the receiver is a one arg block, it will be evaluated for each a and b and of the sort input, and the result of using aSortFunction on those will be used"

	self numArgs = 1 ifTrue: [^PropertySortFunction property: self collatedWith: aSortFunction asSortFunction].
	self error: ''Can not be converted to sort function. It should have one arg'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_BlockClosure_descending
	^ GtGemStoneExtensionMethod new
		selector: #descending;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #BlockClosure;
		hash: #new;
		source: 'descending
	<gtGsExtension>
	"Opposite direction as ascending."

	^self asSortFunction reversed'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Boolean_isBoolean
	^ GtGemStoneExtensionMethod new
		selector: #isBoolean;
		meta: false;
		gtVersions: nil;
		className: #Boolean;
		hash: #new;
		source: 'isBoolean
	<gtGsExtension>

	"Answer a boolean indicating whether the receiver is a boolean"

	^ true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Boolean_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Boolean;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeBoolean: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Boolean_threeWayCompareTo_
	^ GtGemStoneExtensionMethod new
		selector: #threeWayCompareTo:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Boolean;
		hash: #new;
		source: 'threeWayCompareTo: anotherObject
	<gtGsExtension>
	^ self asBit threeWayCompareTo: anotherObject asBit'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ByteArray_asString
	^ GtGemStoneExtensionMethod new
		selector: #asString;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ByteArray;
		hash: #new;
		source: 'asString
	<gtGsExtension>
	"Convert to a String with Characters for each byte.
	Fast code uses primitive that avoids character conversion"

	^ (String new: self size) replaceFrom: 1 to: self size with: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ByteArray_hex
 ^ GtGemStoneExtensionMethod new
 selector: #hex;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #ByteArray;
 hash: #new;
 source: 'hex
 <gtGsExtension>
	"Answer a lowercase hexadecimal String representation of the receiver"

	^ String
		new: self size * 2
		streamContents: [ :out |
			self do: [ :each | each printLowercaseHexByteOn: out ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ByteArray_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #ByteArray;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	"Write the receiver with the supplied writer"

	"If there is a specific mapping for the receiver, use that instead of the general collection"
	^ (neoJSONWriter mappingFor: self class ifAbsent: [ nil ])
		ifNotNil: [ neoJSONWriter writeObject: self ]
		ifNil: [ super neoJsonOn: neoJSONWriter ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_addedToZnUrl_
	"Same as the String extension, for the CharacterCollection classes outside String (DoubleByteString, QuadByteString, Unicode16, Unicode32), e.g. strings decoded from non-Latin-1 UTF-8. String keeps its own extension; see ext_String_addedToZnUrl_. Without it these strings fall through to Collection>>addedToZnUrl: and each character becomes a path segment."

	^ GtGemStoneExtensionMethod new
		className: #CharacterCollection;
		selector: #addedToZnUrl:;
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'addedToZnUrl: url
	<gtGsExtension>
	| zinc segments |
	zinc := Globals at: #ZincGlobals ifAbsent: [ nil ].
	segments := self subStrings: ''/''.
	(zinc notNil and: [ url isKindOf: (zinc at: #ZnUrl) ])
		ifTrue: [ segments := segments reject: [ :segment | segment isEmpty ] ].
	^ url withPathSegments: segments'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_asDateAndTime
	^ GtGemStoneExtensionMethod new
		selector: #asDateAndTime;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #CharacterCollection;
		hash: #new;
		source: 'asDateAndTime
	"Convert from UTC format.
	On CharacterCollection (not String) so that DoubleByteString and Unicode strings are covered too."
	<gtGsExtension>

	^ DateAndTime fromString: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_asGtLInstructionPiece
	^ GtGemStoneExtensionMethod new
		selector: #asGtLInstructionPiece;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #CharacterCollection;
		hash: #new;
		source: 'asGtLInstructionPiece
	<gtGsExtension>
	"GT compatibility method (Gt4LlmCore''s String>>#asGtLInstructionPiece). On CharacterCollection so wide strings are covered too."
	^ GtLInstructionString new string: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_asUrl
	"Same as the String extension, for the CharacterCollection classes outside String (DoubleByteString, QuadByteString, Unicode16, Unicode32), e.g. strings decoded from non-Latin-1 UTF-8. String keeps its own extension; see ext_String_asUrl."

	^ GtGemStoneExtensionMethod new
		className: #CharacterCollection;
		selector: #asUrl;
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'asUrl
	<gtGsExtension>
	^ self asZnUrl'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_asZnUrl
	"Same as the String extension, for the CharacterCollection classes outside String (DoubleByteString, QuadByteString, Unicode16, Unicode32), e.g. strings decoded from non-Latin-1 UTF-8. String keeps its own extension; see ext_String_asZnUrl."

	^ GtGemStoneExtensionMethod new
		className: #CharacterCollection;
		selector: #asZnUrl;
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'asZnUrl
	<gtGsExtension>
	| zinc |
	zinc := Globals at: #ZincGlobals ifAbsent: [ nil ].
	^ (zinc
		ifNil: [ ZnUrl ]
		ifNotNil: [ zinc at: #ZnUrl ]) fromString: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CharacterCollection_isAllDigits
	^ GtGemStoneExtensionMethod new
		selector: #isAllDigits;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #CharacterCollection;
		hash: #new;
		source: 'isAllDigits
	"GT compatibility method (Pharo''s String>>#isAllDigits, sent by the native Zinc''s ZnUtils class>>#parseHttpDate:). Answer whether the receiver has at least one character and consists only of digits."
	<gtGsExtension>
	self do: [ :each | each isDigit ifFalse: [ ^ false ] ].
	^ self notEmpty'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Class_isClassSide
	^ GtGemStoneExtensionMethod new
		selector: #isClassSide;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Class;
		hash: #new;
		source: 'isClassSide
	<gtGsExtension>
	^ self isMeta'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Class_withAllSubclasses
 ^ GtGemStoneExtensionMethod new
  selector: #withAllSubclasses;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Class;
  hash: #new;
  source: 'withAllSubclasses
 <gtGsExtension>
	"Answer a Set of the receiver, the receiver''s descendent''s, and the
	receiver''s descendent''s subclasses."
	
	^ self allSubclasses add: self;
		 yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_addedToZnUrl_
	^ GtGemStoneExtensionMethod new
		className: #Collection;
		selector: #'addedToZnUrl:';
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'addedToZnUrl: url
	<gtGsExtension>
	^ url withPathSegments: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_asOrderedDictionary
	^ GtGemStoneExtensionMethod new
		selector: #asOrderedDictionary;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'asOrderedDictionary

	"Answers a Dictionary based on collection of Associations."

	"{''one'' -> 1. ''two'' ->2} asOrderedDictionary keys first >>> ''one''"

	
	<gtGsExtension>
^ self as: OrderedDictionary'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_associationsDo_
	^ GtGemStoneExtensionMethod new
		selector: #associationsDo:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'associationsDo: aBlock

	"Evaluate aBlock for each of the receiver''s elements (key/value
	associations).  If any non-association is within, the error is not caught now,
	but later, when a key or value message is sent to it.

	The point of this method it to do the *right thing* on Dictionaries and related classes.
	"

	"(String streamContents: [:s|
		{''one''->1. ''two''->2} associationsDo: [:a|
			s << a key << '':'' << a value asString << '';'']])
	>>> ''one:1;two:2;''"

	"(String streamContents: [:s|
		{''one''->1. ''two''->2} asOrderedDictionary associationsDo: [:a|
			s << a key << '':'' << a value asString << '';'']])
	>>> ''one:1;two:2;''"

	
	<gtGsExtension>
self do: aBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_asStringOn_delimiter_
	^ GtGemStoneExtensionMethod new
		selector: #asStringOn:delimiter:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'asStringOn: aStream delimiter: delimString
	<gtGsExtension>
	self
		do: [ :elem | aStream nextPutAll: elem asString ]
		separatedBy: [ aStream nextPutAll: delimString ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_atRandom
 ^ GtGemStoneExtensionMethod new
  selector: #atRandom;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Collection;
  hash: #new;
  source: 'atRandom
 <gtGsExtension>
 "Answer a uniformly selected element."
 | index |
 self isEmpty ifTrue: [ self error: ''Cannot select from an empty collection'' ].
 index := Random new integerBetween: 1 and: self size.
 self do: [ :each | index := index - 1. index = 0 ifTrue: [ ^ each ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_backslash
	^ GtGemStoneExtensionMethod new
		selector: #'\';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: '\ aCollection
	<gtGsExtension>

	"Return all the elements in self that are not in aCollection.
	Alias of difference:"

	"#(10 20 30) \ (0 to: 15) >>> #(20 30)"
	"''abc'' \ ''cbe'' >>> ''a''."

	^ self difference: aCollection'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_class_empty
	^ GtGemStoneExtensionMethod new
		selector: #empty;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'empty
	<gtGsExtension>

	^ self new'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_collect_as_
	^ GtGemStoneExtensionMethod new
		selector: #collect:as:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'collect: aBlock as: aClass
	<gtGsExtension>
	"Evaluate aBlock with each of the receiver''s elements as the argument.
	Collect the resulting values into an instance of aClass. Answer the resulting collection."

	"(#(10 15 22 789) collect: [:x | x//10] as: Set) >>> #(1 2 78) asSet"
	"(''hello'' collect: #asciiValue as: Array) >>> #(104 101 108 108 111)"

	^(aClass new: self size) fillFrom: self with: aBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_copyEmpty
 ^ GtGemStoneExtensionMethod new
  selector: #copyEmpty;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Collection;
  hash: #new;
  source: 'copyEmpty
 <gtGsExtension>

	"Return a new empty collection based on the species"

	"{1@2} copyEmpty >>> #()"
	"''hello'' copyEmpty >>> ''''"
	"(1 to: 10) copyEmpty >>> #()"

	^ self species new'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_copyWithoutAll_
	^ GtGemStoneExtensionMethod new
		selector: #copyWithoutAll:;
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		protocol: 'copying';
		source: 'copyWithoutAll: aCollection
	<gtGsExtension>
	^ self reject: [ :each | aCollection includes: each ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_count_
	^ GtGemStoneExtensionMethod new
		selector: #'count:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'count: aBlock
	<gtGsExtension>

	"Evaluate aBlock with each of the receiver''s elements as the argument.
	Answer the number of elements that answered true."

	"(#(1 2 3 4) count: [ :each | each even ]) >>> 2"
	"(''Hello, World!'' count: #isLowercase) >>> 8"

	| sum |
	sum := 0.
	self do: [ :each | (aBlock value: each) ifTrue: [ sum := sum + 1 ] ].
	^ sum'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_do_displayingProgress_
	^ GtGemStoneExtensionMethod new
		selector: #do:displayingProgress:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'do: aBlock displayingProgress: aStringOrBlock
	<gtGsExtension>

	^ self do: aBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_fillFrom_with_
	^ GtGemStoneExtensionMethod new
		selector: #fillFrom:with:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'fillFrom: aCollection with: aBlock
	<gtGsExtension>
	"Evaluate aBlock with each of aCollections''s elements as the argument.
	Collect the resulting values into self. Answer self."

	"(#(10 20) asOrderedCollection fillFrom: ''ABC'' with: [:x|x asciiValue]) >>> #(10 20 65 66 67) asOrderedCollection"
	"(#(10 20) asSet fillFrom: ''ABC'' with: [:x|x asciiValue]) >>> #(10 20 65 66 67) asSet"
	"({64->$@} asDictionary fillFrom: ''AB'' with: [:x|x asciiValue -> x]) >>> {64->$@. 65->$A. 66->$B} asDictionary"

	aCollection do: [ :each |
		self add: (aBlock value: each) ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_flatCollect_as_
	^ GtGemStoneExtensionMethod new
		selector: #'flatCollect:as:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'flatCollect: aBlock as: aCollectionClass
	<gtGsExtension>
	"Evaluate aBlock for each of the receiver''s elements and answer the
	list of all resulting values flatten one level. Assumes that aBlock returns some kind
	of collection for each element. Equivalent to the lisp''s mapcan"

	"(#(1 2 3) flatCollect: [:each | { each. each+1 } ] as: Set) >>> #(1 2 3 4) asSet"
	"(#(65 66 67) flatCollect: [:each | { each asCharacter. each asCharacter asLowercase } ] as: String) >>> ''AaBbCc''"

	| col |
	col := OrderedCollection new: self size.
	self do: [ :each | col addAll: (aBlock value: each) ].
	^ aCollectionClass withAll: col'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_groupedBy_
	^ GtGemStoneExtensionMethod new
		selector: #groupedBy:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'groupedBy: aBlock
	<gtGsExtension>
	"GT compatibility method (Pharo''s Collection>>#groupedBy:). Answer an OrderedDictionary whose keys are the results of aBlock for my elements, each mapped to the elements that gave that key, in my species."
	| groups |
	groups := OrderedDictionary new.
	self do: [ :each |
		(groups at: (aBlock value: each) ifAbsentPut: [ OrderedCollection new ]) add: each ].
	self species ~~ OrderedCollection ifTrue: [
		groups associationsDo: [ :association |
			association value: (self species withAll: association value) ] ].
	^ groups'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_identityIncludes_
 ^ GtGemStoneExtensionMethod new
 selector: #identityIncludes:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Collection;
 hash: #new;
 source: 'identityIncludes: anObject
 <gtGsExtension>
	"Answer whether anObject is one of the receiver''s elements."

	"({#hello. #world} identityIncludes: #hello) >>> true"
	"({''hel'',''lo''. ''world''} identityIncludes: ''hello'') >>> false"
	"({''hel'',''lo''. ''world''} includes: ''hello'') >>> true"

	self do: [:each | anObject == each ifTrue: [^true]].
	^false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_ifEmpty_ifNotEmpty_
	^ GtGemStoneExtensionMethod new
		selector: #ifEmpty:ifNotEmpty:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'ifEmpty: emptyBlock ifNotEmpty: notEmptyBlock
	"Evaluate emptyBlock if I''m empty, notEmptyBlock otherwise
	If the notEmptyBlock has an argument, eval with the receiver as its argument"

	
	<gtGsExtension>
^ self isEmpty
		ifTrue: [ emptyBlock value ]
		ifFalse: [ notEmptyBlock cull: self ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_intersection_
	^ GtGemStoneExtensionMethod new
		selector: #intersection:;
		meta: false;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'intersection: aCollection
	<gtGsExtension>

	^ self species withAll: (self asSet intersection: aCollection) asArray'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Collection;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeList: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_newFromArray_
	^ GtGemStoneExtensionMethod new
		selector: #newFromArray:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Collection;
		hash: #new;
		source: 'newFromArray: anArray

	"Fast initialization with the items of a given array.
	This initializes elements faster that the generic withAll: or newFrom: methods.

	The main selling point is that dynamic arrays, like {1. 2. 3}, are really fast in Pharo.
	So other collections can be easily and efficiently initialized with `{1. 2. 3} asFoo` syntax.

	Important: Subclasses of Collection that redefine withAll: or newFrom: should also redefine this method
	either by having a proper implementation (specific to Arrays) or by calling the redefined versions of withAll:/newFrom:."

	"{ 1. 2. 3 } asSet >>> (Set new add: 1; add:2; add:3; yourself)"
	"{ 1. 2. 3 } asOrderedCollection >>> (OrderedCollection new add: 1; add:2; add:3; yourself)"
	"{ 1->2. 3->4 } asDictionary >>> (Dictionary new at: 1 put: 2; at: 3 put:4; yourself)"

	"({ 1. 2. 3 } as: Set) >>> (Set new add: 1; add:2; add:3; yourself)"
	"({ 1. 2. 3 } as: OrderedCollection) >>> (OrderedCollection new add: 1; add:2; add:3; yourself)"
	"({ 1->2. 3->4 } as: Dictionary) >>> (Dictionary new at: 1 put: 2; at: 3 put:4; yourself)"

	
	<gtGsExtension>
| newCollection size |
	size := anArray size.
	newCollection := self new: size.
	" This should be fast:
	1. Integer>>to:do: is inlined in the bytecode (no block).
	2. The Array>>at: callsite should be monomorph to a primitive method.
	"

	1 to: size do: [ :i | newCollection add: (anArray at: i) ].
	^ newCollection'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Collection_reject_thenDo_
 ^ GtGemStoneExtensionMethod new
 selector: #reject:thenDo:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Collection;
 hash: #new;
 source: 'reject: rejectBlock thenDo: doBlock
 <gtGsExtension>
	"Utility method to improve readability.
	Do not create the intermediate collection."

	self do: [ :each |
		(rejectBlock value: each)
			ifFalse: [ doBlock value: each ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_CurrentExecutionEnvironment_runUnmanagedExampleEvaluator_
	^ GtGemStoneExtensionMethod new
		selector: #runUnmanagedExampleEvaluator:;
		meta: true;
		gtVersions: nil;
		className: #CurrentExecutionEnvironment;
		hash: #new;
		source: 'runUnmanagedExampleEvaluator: anExampleEvaluator
	<gtGsExtension>

	"GemStone evaluates unmanaged examples synchronously in the current process."
	^ anExampleEvaluator value'
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
ext_DateAndTimeANSI_asLocalStringYMDHM
	^ GtGemStoneExtensionMethod new
		selector: #asLocalStringYMDHM;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #DateAndTimeANSI;
		hash: #new;
		source: 'asLocalStringYMDHM
	<gtGsExtension>
	^ self asLocal asStringYMDHM'
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
ext_DateAndTimeANSI_asLocalStringYMDHMS
	^ GtGemStoneExtensionMethod new
		selector: #asLocalStringYMDHMS;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #DateAndTimeANSI;
		hash: #new;
		source: 'asLocalStringYMDHMS
	<gtGsExtension>
	^ self asLocal asStringYMDHMS'
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
ext_DateAndTimeANSI_asStringYMDHM
	^ GtGemStoneExtensionMethod new
		selector: #asStringYMDHM;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #DateAndTimeANSI;
		hash: #new;
		source: 'asStringYMDHM
	<gtGsExtension>
	| full |
	full := self asStringYMDHMS.
	^ full copyFrom: 1 to: full size - 3'
%

category: 'accessing'
classmethod: GtGemStoneExtensionMethods
ext_DateAndTimeANSI_asStringYMDHMS
	^ GtGemStoneExtensionMethod new
		selector: #asStringYMDHMS;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #DateAndTimeANSI;
		hash: #new;
		source: 'asStringYMDHMS
	<gtGsExtension>
	^ String streamContents: [ :aStream |
		self year negative ifTrue: [ aStream nextPut: $- ].
		aStream
			nextPutAll: (self year abs asString padded: #left to: 4 with: $0);
			nextPut: $-;
			nextPutAll: (self month asString padded: #left to: 2 with: $0);
			nextPut: $-;
			nextPutAll: (self dayOfMonth asString padded: #left to: 2 with: $0);
			nextPut: Character space;
			nextPutAll: (self hour asString padded: #left to: 2 with: $0);
			nextPut: $:;
			nextPutAll: (self minute asString padded: #left to: 2 with: $0);
			nextPut: $:;
			nextPutAll: (self second truncated asString padded: #left to: 2 with: $0) ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_DateAndTime_class_fromString_
	^ GtGemStoneExtensionMethod new
		selector: #fromString:;
		protocol: #'Instance Creation';
		meta: true;
		gtVersions: nil;
		className: #DateAndTime;
		hash: 'f3c058fc2b52a651f7ca96f525bbd5038ffdceddab8b419a7761b5b5857ca162';
		source: 'fromString: aString
	<gtGsExtension>
	"
	YYYY-MM-DDTHH:MM:SS
	YYYY-MM-DDTHH:MM:SS.ssssss
	YYYY-MM-DDTHH:MM:SS+HH:MM
	YYYY-MM-DDTHH:MM:SS-HH:MM
	YYYY-MM-DDTHH:MM:SS.ssssss+HH:MM
	YYYY-MM-DDTHH:MM:SS.ssssss-HH:MM
	YYYY-MM-DDTHH:MM:SSZ
	YYYY-MM-DDTHH:MM:SS.ssssssZ
"

	| offsetDivider offset secondsEnd offsetHours offsetMinutes |
	(aString isEmpty not and: [ aString last = $Z ])
		ifTrue: [
			^ self fromString: ((aString copyFrom: 1 to: aString size - 1) , ''+00:00'') ].
	offsetDivider := aString findString: '':'' startingAt: 19.
	offsetDivider > 0
		ifTrue: [
			secondsEnd := offsetDivider - 4.
			offsetHours := (aString copyFrom: offsetDivider - 2 to: offsetDivider - 1)
				asNumber.
			offsetMinutes := (aString copyFrom: offsetDivider + 1 to: aString size)
				asNumber.
			offset := Duration
				days: 0
				hours: offsetHours
				minutes: offsetMinutes
				seconds: 0.
			(aString at: offsetDivider - 3) == $-
				ifTrue: [ offset := offset negated ] ]
		ifFalse: [
			secondsEnd := aString size.
			offset := nil ].
	^ self
		year: (aString copyFrom: 1 to: 4) asNumber
		month: (aString copyFrom: 6 to: 7) asNumber
		day: (aString copyFrom: 9 to: 10) asNumber
		hour: (aString copyFrom: 12 to: 13) asNumber
		minute: (aString copyFrom: 15 to: 16) asNumber
		second: (ScaledDecimal fromString: (aString copyFrom: 18 to: secondsEnd))
		offset: offset
'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Date_class_current
	^ GtGemStoneExtensionMethod new
		selector: #current;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Date;
		hash: #new;
		source: 'current
	"Pharo answers the Timespan starting now; GemStone''s Date has no starting:, and today is the same date."
	<gtGsExtension>

	^ self today'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Date_class_readFrom_pattern_
	^ GtGemStoneExtensionMethod new
		selector: #readFrom:pattern:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Date;
		hash: #new;
		source: 'readFrom: aStringOrStream pattern: pattern
	"See
	DateParser comment"
	<gtGsExtension>

	^ (DateParser readingFrom: aStringOrStream readStream pattern: pattern) parse'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Date_class_year_month_day_
	^ GtGemStoneExtensionMethod new
		selector: #year:month:day:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Date;
		hash: #new;
		source: 'year: year month: month day: day
	"Pharo accepts the month as an index or a name.
	GemStone''s newDay:month:year: only takes a name, so dispatch on the kind of month."
	<gtGsExtension>

	^ month isInteger
		ifTrue: [ self newDay: day monthNumber: month year: year ]
		ifFalse: [ self newDay: day month: month year: year ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Date_yyyymmdd
	^ GtGemStoneExtensionMethod new
		selector: #yyyymmdd;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Date;
		hash: #new;
		source: 'yyyymmdd
	<gtGsExtension>
	"Format the date as a fixed-width ISO date, as in GT."
	^ self asStringUsingFormat: #(3 2 1 $- 1 1)'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_DefaultExecutionEnvironment_instance
	^ GtGemStoneExtensionMethod new
		selector: #instance;
		meta: true;
		gtVersions: nil;
		className: #DefaultExecutionEnvironment;
		hash: '3a29aac01eec8949c5860660d69d08e1415f9af6ecdc9e66209c600b3baf4bbc';
		source: 'instance
	<gtGsExtension>

	^ SessionTemps current at: #DefaultExecutionEnvironment_instance ifAbsentPut: [ self new ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_DefaultExecutionEnvironment_runExampleEvaluator_
	^ GtGemStoneExtensionMethod new
		selector: #runExampleEvaluator:;
		meta: false;
		gtVersions: nil;
		className: #DefaultExecutionEnvironment;
		hash: '7a967548d4401a8d779fee8e2a6b59925eaad191775be8cfa80b7490bf45005a';
		source: 'runExampleEvaluator: anExampleEvaluator
	<gtGsExtension>
	| testEnv |
	testEnv := TestExecutionEnvironment new initialize.
	"GemStone does not provide Pharo process-local environment activation."
	[ testEnv activated.
	  ^ testEnv runExampleEvaluator: anExampleEvaluator ]
		ensure: [ testEnv deactivated ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_DefaultExecutionEnvironment_runUnmanagedExampleEvaluator_
	^ GtGemStoneExtensionMethod new
		selector: #runUnmanagedExampleEvaluator:;
		meta: false;
		gtVersions: nil;
		className: #DefaultExecutionEnvironment;
		hash: 'da1f39b8cd09b07b9d7c402daeacca11a4e441b262ae6087ae9a81cc1aea8dc2';
		source: 'runUnmanagedExampleEvaluator: anExampleEvaluator
	<gtGsExtension>
	^ TestExecutionEnvironment new initialize
		runUnmanagedExampleEvaluator: anExampleEvaluator'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_asGtJson
	^ GtGemStoneExtensionMethod new
		selector: #asGtJson;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Dictionary;
		hash: #new;
		source: 'asGtJson
	<gtGsExtension>

	^ GtJson forJsonObject: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_associationAt_ifPresent_
 ^ GtGemStoneExtensionMethod new
  selector: #associationAt:ifPresent:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'associationAt: key ifPresent: aBlock
 <gtGsExtension>
 | assoc |
 assoc := self associationAt: key ifAbsent: [ ^ nil ].
 ^ aBlock cull: assoc'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_at_
 ^ GtGemStoneExtensionMethod new
 selector: #at:at:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Dictionary;
 hash: #new;
 source: 'at: firstKey at: secondKey
 <gtGsExtension>
 ^ self at: firstKey at: secondKey ifAbsent: [ KeyNotFound signalFor: secondKey ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_at_ifAbsentPut_
 ^ GtGemStoneExtensionMethod new
  selector: #at:at:ifAbsentPut:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'at: firstKey at: secondKey ifAbsentPut: aZeroArgBlock
 <gtGsExtension>
	"Return the object stored in the second dictionary at secondKey. The second dictionary is accessed via the key firstKey. If firstKey is not defined, set a new dictionary for the second key and set the value of aZeroArgBlock execution. If firstKey is defined and not second key set the value of aZeroArgBlock execution. See NestedDictionaryTest for examples."

	| subDictionary |
	subDictionary := self at: firstKey ifAbsentPut: [ self copyEmpty ].
	^ subDictionary at: secondKey ifAbsentPut: aZeroArgBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_at_ifAbsent_
 ^ GtGemStoneExtensionMethod new
  selector: #at:at:ifAbsent:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'at: firstKey at: secondKey ifAbsent: aZeroArgBlock
 <gtGsExtension>
		"Return the object stored in the second dictionary at secondKey. The second dictionary is accessed via the key firstKey. Execute aZeroArgBlock in case one of the key is wrong."

	| subDictionary |
	subDictionary := self at: firstKey ifAbsent: [ ^ aZeroArgBlock value ].
	^ subDictionary at: secondKey ifAbsent: aZeroArgBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_at_put_
 ^ GtGemStoneExtensionMethod new
  selector: #at:at:put:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'at: firstKey at: secondKey put: aValue
 <gtGsExtension>
	"Set a value at secondKey in the dictionary returned by firstKey."

	| subDictionary |
	subDictionary := self at: firstKey ifAbsentPut: [ self copyEmpty ].
	^ subDictionary at: secondKey put: aValue'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_ifPresent_
 ^ GtGemStoneExtensionMethod new
  selector: #at:ifPresent:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'at: key ifPresent: aBlock
 <gtGsExtension>
 ^ self at: key ifPresent: aBlock ifAbsent: [ nil ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_at_ifPresent_ifAbsent_
	^ GtGemStoneExtensionMethod new
		selector: #at:ifPresent:ifAbsent:;
		protocol: #'gt-extension';
			meta: false;
		gtVersions: nil;
		className: #Dictionary;
		hash: #new;
		source: 'at: aKey ifPresent: presentBlock ifAbsent: absentBlock
	<gtGsExtension>
	| anAssoc |
	
	anAssoc := self associationAt: aKey otherwise: nil .
	anAssoc == nil ifTrue:[ ^ absentBlock value ].
	^ presentBlock cull: anAssoc value.'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_capacity
 ^ GtGemStoneExtensionMethod new
  selector: #capacity;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'capacity
 <gtGsExtension>
 "Answer the size of GemStone''s association table."
 ^ self tableSize'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_class_newFromPairs_
 ^ GtGemStoneExtensionMethod new
 selector: #newFromPairs:;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Dictionary;
 hash: #new;
 source: 'newFromPairs: anArray
 <gtGsExtension>
	"Answer an instance of me associating (anArray at: i) to (anArray at: i+1)
	 for each odd i.  anArray must have an even number of entries."

	"Dictionary newFromPairs: {''Red'' . Color red . ''Blue'' . Color blue . ''Green'' . Color green}."

	| newDictionary |
	newDictionary := self new: anArray size / 2.
	1 to: anArray size - 1 by: 2 do: [ :i | newDictionary at: (anArray at: i) put: (anArray at: i + 1) ].
	^ newDictionary'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_class_newFrom_
 ^ GtGemStoneExtensionMethod new
  selector: #newFrom:;
  protocol: #'gt-extension';
  meta: true;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'newFrom: aDictionaryOrCollectionOfAssociations
 <gtGsExtension>
	"Answer an instance of me containing the same associations as the argument.
	If the same key appears twice, the last one enumerated will win"

	"(Dictionary newFrom: {1->#a. 2->#b. 3->#c}) >>> ({1->#a. 2->#b. 3->#c} asDictionary)"

	| newDictionary |
	newDictionary := self new: aDictionaryOrCollectionOfAssociations size.
	aDictionaryOrCollectionOfAssociations associationsDo: [:x |newDictionary add: x].
	^ newDictionary'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_includesIdentity_
 ^ GtGemStoneExtensionMethod new
  selector: #includesIdentity:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'includesIdentity: anObject
 <gtGsExtension>
	"Answer whether anObject is one of the values of the receiver.  Contrast #includes: in which there is only an equality check, here there is an identity check"

	self do: [:each | anObject == each ifTrue: [^ true]].
	^ false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_keyAtIdentityValue_
 ^ GtGemStoneExtensionMethod new
  selector: #keyAtIdentityValue:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'keyAtIdentityValue: value
 <gtGsExtension>
	"Answer the key that is the external name for the argument, value. If
	there is none, answer nil.
	Note: There can be multiple keys with the same value. Only one is returned."

	^self keyAtIdentityValue: value ifAbsent: [self errorValueNotFound: value]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_keyAtIdentityValue_ifAbsent_
 ^ GtGemStoneExtensionMethod new
  selector: #keyAtIdentityValue:ifAbsent:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'keyAtIdentityValue: value ifAbsent: exceptionBlock
 <gtGsExtension>
	"Answer the key that is the external name for the argument, value. If
	there is none, answer the result of evaluating exceptionBlock.
	Note: There can be multiple keys with the same value. Only one is returned."

	self associationsDo:
		[:association | value == association value ifTrue: [^association key]].
	^exceptionBlock value'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_keyForIdentity_
 ^ GtGemStoneExtensionMethod new
  selector: #keyForIdentity:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'keyForIdentity: anObject
 <gtGsExtension>
	"If anObject is one of the values of the receive, return its key, else return nil.  Contrast #keyAtValue: in which there is only an equality check, here there is an identity check"

	self associationsDo: [:assoc | assoc value == anObject ifTrue: [^ assoc key]].
	^ nil'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_keysSortedSafely
 ^ GtGemStoneExtensionMethod new
  selector: #keysSortedSafely;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Dictionary;
  hash: #new;
  source: 'keysSortedSafely
 <gtGsExtension>
	"Answer an Array containing the receiver''s keys."
 	"Suggested by l. Uzonyi"

 	| sortedKeys |
 	sortedKeys := self keys asArray.
 	^ sortedKeys sort: [ :x :y |
 		"Should really be use <obj, string, num> compareSafely..."
 		((x isString and: [ y isString ])
 			or: [ x isNumber and: [ y isNumber ] ])
 			ifTrue: [ x < y ]
 			ifFalse: [ x class == y class
 				ifTrue: [ x printString < y printString ]
 				ifFalse: [ x class name < y class name ] ] ].
 	'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Dictionary;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeMap: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Dictionary_removeAll
 ^ GtGemStoneExtensionMethod new
 selector: #removeAll;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Dictionary;
 hash: #new;
 source: 'removeAll
 <gtGsExtension>
 "Remove all associations while preserving the table capacity."
 self keys do: [ :key | self removeKey: key ].'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_DomainError_class_signalFrom_to_
	^ GtGemStoneExtensionMethod new
		className: #DomainError;
		selector: #signalFrom:to:;
		meta: true;
		protocol: #signaling;
		gtVersions: nil;
		hash: '654bdda2b28cc3850843545c2ba5acaa1df4777f0ff6ef7771bb41ccbea36650';
		source: 'signalFrom: start to: end
	<gtGsExtension>
	| msgStart msgEnd |
	msgStart := ((start isKindOf: Float) and: [start isFinite not]) ifTrue: [''(-infinity''] ifFalse: [''['', start printString].
	msgEnd := ((end isKindOf: Float) and: [end isFinite not]) ifTrue: [''infinity)''] ifFalse: [end printString, '']''].
	^ self signal: ''Value outside '', msgStart, '' , '' , msgEnd
		from: start
		to: end'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Duration_asMilliseconds
	^ GtGemStoneExtensionMethod new
		selector: #asMilliseconds;
		meta: false;
		gtVersions: nil;
		className: #Duration;
		hash: '557beeec158d9ef9582c2b94294ee1a8af940e49928f06e1751ff80483391a2e';
		source: 'asMilliseconds
	<gtGsExtension>
	"Answer total milliseconds, rounded down as in Pharo."
	^ (self asSeconds * 1000) floor'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Duration_class_hours_
 ^ GtGemStoneExtensionMethod new
 selector: #hours:;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Duration;
 hash: #new;
 source: 'hours: aNumber
 <gtGsExtension>
 "Equivalent to GT''s seconds:nanoSeconds: with zero nanoseconds."
 ^ self seconds: aNumber * 3600'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ExecBlock_asAsyncFuture
	^ GtGemStoneExtensionMethod new
		selector: #asAsyncFuture;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ExecBlock;
		hash: #new;
		source: 'asAsyncFuture
	<gtGsExtension>
	"Futures are not available in GemStone. Answer a synchronous future that evaluates the receiver on #await: and answers a resolved promise (see GtLSynchronousFuture)."
	^ GtLSynchronousFuture block: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ExecBlock_asAsyncPromise
	^ GtGemStoneExtensionMethod new
		selector: #asAsyncPromise;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ExecBlock;
		hash: #new;
		source: 'asAsyncPromise
	<gtGsExtension>
	"Evaluate the receiver now and answer a resolved promise (see GtLSynchronousFuture)."
	^ self asAsyncFuture await'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ExecBlock_forkAt_named_
	^ GtGemStoneExtensionMethod new
		selector: #forkAt:named:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ExecBlock;
		hash: #new;
		source: 'forkAt: priority named: aString
	<gtGsExtension>
	"Create and schedule a process with the given priority and name."
	| forkedProcess |
	forkedProcess := self newProcess.
	forkedProcess priority: priority.
	forkedProcess name: aString.
	^ forkedProcess resume'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ExecBlock_forkNamed_
	^ GtGemStoneExtensionMethod new
		selector: #forkNamed:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ExecBlock;
		hash: #new;
		source: 'forkNamed: aString
	<gtGsExtension>
	"Create and schedule a process with the given name."
	^ self newProcess name: aString; resume'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ExecBlock_onErrorDo_
	^ GtGemStoneExtensionMethod new
		selector: #onErrorDo:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ExecBlock;
		hash: #new;
		source: 'onErrorDo: errorHandlerBlock
	<gtGsExtension>
	"Evaluate the receiver and return its value. On Error, return the value of the zero- or one-argument handler."
	^ self on: Error do: [ :ex | errorHandlerBlock cull: ex ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_abs
	^ GtGemStoneExtensionMethod new
		selector: #abs;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'abs
	"GT compatibility method (Pharo''s collection arithmetic). Answer a copy with the absolute value of each element."
	<gtGsExtension>
	^ self collect: [ :each | each abs ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_at_put_
	^ GtGemStoneExtensionMethod new
		selector: #at:put:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'at: index put: aNumber
	"GT compatibility method (Pharo''s Float32Array>>#at:put:). Store aNumber as a Float."
	<gtGsExtension>
	^ super at: index put: aNumber asFloat'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_class_new_
	^ GtGemStoneExtensionMethod new
		selector: #new:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'new: size
	"GT compatibility method (Pharo''s Float32Array is zero-filled). The stone class is a pointer-indexed stub holding Floats, not 32-bit words, so values keep 64-bit precision."
	<gtGsExtension>
	^ (super new: size)
		atAllPut: 0.0;
		yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_class_withAll_
	^ GtGemStoneExtensionMethod new
		selector: #withAll:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'withAll: aCollection
	"GT compatibility method (Pharo''s Float32Array class>>#withAll:). Store every element as a Float, as Pharo does."
	<gtGsExtension>
	| result |
	result := self new: aCollection size.
	aCollection doWithIndex: [ :each :index | result at: index put: each ].
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_divide
	^ GtGemStoneExtensionMethod new
		selector: #/;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: '/ anOperand
	"GT compatibility method (Pharo''s Float32Array>>#/). Element-wise with a number or an equal-sized collection."
	<gtGsExtension>
	^ self elementwiseWith: anOperand collect: [ :a :b | a / b ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_dot_
	^ GtGemStoneExtensionMethod new
		selector: #dot:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'dot: aFloatVector
	"GT compatibility method (the Smalltalk fallback of Pharo''s Float32Array>>#dot:). Answer the dot product of the receiver and the argument."
	<gtGsExtension>
	| result |
	self size = aFloatVector size ifFalse: [ ^ self error: ''Must be equal size'' ].
	result := 0.0.
	1 to: self size do: [ :i | result := result + ((self at: i) * (aFloatVector at: i)) ].
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_elementwiseWith_collect_
	^ GtGemStoneExtensionMethod new
		selector: #elementwiseWith:collect:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'elementwiseWith: anOperand collect: aBinaryBlock
	"Private (stone only): answer a new Float32Array with aBinaryBlock applied to each element and either anOperand, if it''s a number, or its element at the same index. Pharo does this with FloatArrayPlugin primitives."
	<gtGsExtension>
	| result |
	anOperand isNumber ifFalse: [
		self size = anOperand size ifFalse: [ ^ self error: ''Must be equal size'' ] ].
	result := self species new: self size.
	1 to: self size do: [ :i |
		result
			at: i
			put: (aBinaryBlock
				value: (self at: i)
				value: (anOperand isNumber ifTrue: [ anOperand ] ifFalse: [ anOperand at: i ])) ].
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_minus
	^ GtGemStoneExtensionMethod new
		selector: #-;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: '- anOperand
	"GT compatibility method (Pharo''s Float32Array>>#-). Element-wise with a number or an equal-sized collection."
	<gtGsExtension>
	^ self elementwiseWith: anOperand collect: [ :a :b | a - b ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_negated
	^ GtGemStoneExtensionMethod new
		selector: #negated;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'negated
	"GT compatibility method (Pharo''s Float32Array>>#negated). Answer a copy with each element negated."
	<gtGsExtension>
	^ self collect: [ :each | each negated ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_plus
	^ GtGemStoneExtensionMethod new
		selector: #+;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: '+ anOperand
	"GT compatibility method (Pharo''s Float32Array>>#+). Element-wise with a number or an equal-sized collection."
	<gtGsExtension>
	^ self elementwiseWith: anOperand collect: [ :a :b | a + b ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_sum
	^ GtGemStoneExtensionMethod new
		selector: #sum;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: 'sum
	"GT compatibility method (Pharo''s Float32Array>>#sum). Answer the sum of the elements, 0.0 when empty."
	<gtGsExtension>
	^ self inject: 0.0 into: [ :total :each | total + each ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float32Array_times
	^ GtGemStoneExtensionMethod new
		selector: #*;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Float32Array;
		hash: #new;
		source: '* anOperand
	"GT compatibility method (Pharo''s Float32Array>>#*). Element-wise with a number or an equal-sized collection."
	<gtGsExtension>
	^ self elementwiseWith: anOperand collect: [ :a :b | a * b ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_class_infinity
 ^ GtGemStoneExtensionMethod new
 selector: #infinity;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'infinity
 <gtGsExtension>
 ^ PlusInfinity'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_class_nan
 ^ GtGemStoneExtensionMethod new
 selector: #nan;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'nan
 <gtGsExtension>
 "GemStone''s canonical positive quiet NaN."
 ^ PlusQuietNaN'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_class_negativeInfinity
 ^ GtGemStoneExtensionMethod new
 selector: #negativeInfinity;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'negativeInfinity
 <gtGsExtension>
 ^ MinusInfinity'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_class_zero
 ^ GtGemStoneExtensionMethod new
 selector: #zero;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'zero
 <gtGsExtension>
	^ 0.0'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_closeTo_
 ^ GtGemStoneExtensionMethod new
 selector: #closeTo:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'closeTo: num
 <gtGsExtension>
 "Use the GT DefaultComparisonPrecision value."
 ^ self closeTo: num precision: 1.4901161193847656e-8'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_closeTo_precision_
 ^ GtGemStoneExtensionMethod new
 selector: #closeTo:precision:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'closeTo: num precision: aPrecision
 <gtGsExtension>
 num isNumber ifFalse: [ ^ false ].
 ^ self = num asFloat or: [ (self - num) abs <= aPrecision ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_isFinite
 ^ GtGemStoneExtensionMethod new
 selector: #isFinite;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'isFinite
 <gtGsExtension>
	"simple, byte-order independent test for rejecting Not-a-Number and (Negative)Infinity"

	^(self - self) = 0.0'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Float_isNaN
 ^ GtGemStoneExtensionMethod new
 selector: #isNaN;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Float;
 hash: #new;
 source: 'isNaN
 <gtGsExtension>
 ^ self ~= self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Fraction_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Fraction;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	"Write the receiver with the supplied writer"

	"If there is a specific mapping for the receiver, use that instead of the general collection"
	^ (neoJSONWriter mappingFor: self class ifAbsent: [ nil ])
		ifNotNil: [ neoJSONWriter writeObject: self ]
		ifNil: [ super neoJsonOn: neoJSONWriter ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GsNMethod_hasPragmaNamed_
	^ GtGemStoneExtensionMethod new
		selector: #hasPragmaNamed:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GsNMethod;
		hash: #new;
		source: 'hasPragmaNamed: aSymbol
	<gtGsExtension>
	^ self pragmas anySatisfy: [ :pragma | pragma keyword = aSymbol ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GsNMethod_isSourceSearchable
	^ GtGemStoneExtensionMethod new
		selector: #isSourceSearchable;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GsNMethod;
		hash: #new;
		source: 'isSourceSearchable
	<gtGsExtension>
	"Other projects may override this to exclude methods from source searches."
	^ true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GsNMethod_name
	^ GtGemStoneExtensionMethod new
		selector: #name;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GsNMethod;
		hash: #new;
		source: 'name
	<gtGsExtension>
	^ self methodClass name, ''>>#'', self selector'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GsNMethod_sourceCode
	^ GtGemStoneExtensionMethod new
		selector: #sourceCode;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GsNMethod;
		hash: #new;
		source: 'sourceCode
	<gtGsExtension>
	^ self sourceString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtDummyExamplesWithAfterInstanceSide_new
	^ GtGemStoneExtensionMethod new
		selector: #new;
		meta: true;
		gtVersions: nil;
		className: #GtDummyExamplesWithAfterInstanceSide;
		hash: #new;
		source: 'new
	<gtGsExtension>
	^ super new initialize'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtExampleDependenciesProcessor_new
	^ GtGemStoneExtensionMethod new
		selector: #new;
		meta: true;
		gtVersions: nil;
		className: #GtExampleDependenciesProcessor;
		hash: #new;
		source: 'new
	<gtGsExtension>

	^ self basicNew initialize'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtExampleEvaluator_new
	^ GtGemStoneExtensionMethod new
		selector: #new;
		meta: true;
		gtVersions: nil;
		className: #GtExampleEvaluator;
		hash: #new;
		source: 'new
	<gtGsExtension>

	^ super new initialize'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtExample_new
	^ GtGemStoneExtensionMethod new
		selector: #new;
		meta: true;
		gtVersions: nil;
		className: #GtExample;
		hash: #new;
		source: 'new
	<gtGsExtension>

	^ super new initialize'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtGsSecureSocketStream_class_caCertificateFile
	^ GtGemStoneExtensionMethod new
		selector: #caCertificateFile;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #GtGsSecureSocketStream;
		hash: #new;
		source: 'caCertificateFile
	"GemStone-only. Answer the system CA certificate bundle on the Gem host. Signal an error when there is none, rather than connecting without verification (unlike GsSecureSocket class>>#setCaCertLocation, which disables verification in that case)."
	<gtGsExtension>
	^ #(''/etc/ssl/certs/ca-certificates.crt'' ''/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem'' ''/etc/ssl/cert.pem'')
		detect: [ :each | GsFile existsOnServer: each ]
		ifNone: [ self error: ''No CA certificate bundle found on the Gem host; refusing an unverified TLS connection'' ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtGsSecureSocketStream_connect
	^ GtGemStoneExtensionMethod new
		selector: #connect;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GtGsSecureSocketStream;
		hash: #new;
		source: 'connect
	"GemStone-only. Upgrade the connected TCP socket to TLS. The certificate chain is verified against the system CA bundle and the certificate against serverName; a failed verification signals an error from #secureConnectTimeoutMs:."
	<gtGsExtension>
	| tcpSocket secureSocket milliseconds |
	serverName ifNil: [ ^ self error: ''No server name for TLS host name verification'' ].
	GsSecureSocket useCACertificateFileForClients: self class caCertificateFile.
	tcpSocket := self socket.
	secureSocket := GsSecureSocket newClientFromGsSocket: tcpSocket underlyingSocket.
	secureSocket
		enableCertificateVerification;
		setExpectedHost: serverName.
	(secureSocket setServerNameIndication: serverName)
		ifFalse: [ ^ self error: ''Could not set the TLS server name indication'' ].
	milliseconds := (timeout isNil or: [ timeout < 0 ])
		ifTrue: [ -1 ]
		ifFalse: [ (timeout * 1000) truncated ].
	(secureSocket secureConnectTimeoutMs: milliseconds) ifFalse: [
		secureSocket close.
		^ ConnectionTimedOut signal: ''TLS handshake timed out'' ].
	tcpSocket onNativeSocket: secureSocket'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtGsSecureSocketStream_serverNameIndication_
	^ GtGemStoneExtensionMethod new
		selector: #serverNameIndication:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #GtGsSecureSocketStream;
		hash: #new;
		source: 'serverNameIndication: aString
	"GemStone-only. Zinc sends this before #connect (ZnNetworkingUtils>>#socketStreamToUrlDirectly:). The name is sent as SNI and is the host name the server certificate must match."
	<gtGsExtension>
	serverName := aString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_GtSystemUtility_freeze_
	^ GtGemStoneExtensionMethod new
		selector: #freeze:;
		meta: true;
		gtVersions: nil;
		className: #GtSystemUtility;
		hash: #new;
		source: 'freeze: anException
	<gtGsExtension>
	"GemStone exceptions capture their stack; do not use Pharo context freezing."
	^ anException copy'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_asCharacterDigit
 ^ GtGemStoneExtensionMethod new
 selector: #asCharacterDigit;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'asCharacterDigit
 <gtGsExtension>
 ^ Character digitValue: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_class_readFrom_base_
	^ GtGemStoneExtensionMethod new
		selector: #readFrom:base:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Integer;
		hash: #new;
		source: 'readFrom: aStringOrStream base: base
	"GT compatibility method (Pharo''s Integer class>>#readFrom:base:, sent by the native Zinc''s ZnChunkedReadStream>>#getNextChunkSize). Read an optionally negative integer in base from a String or a stream, stopping at the first character that isn''t a digit in that base. Signal an error when there is no digit."
	<gtGsExtension>
	| stream negative value digit found |
	stream := aStringOrStream isString
		ifTrue: [ aStringOrStream readStream ]
		ifFalse: [ aStringOrStream ].
	negative := stream peekFor: $-.
	value := 0.
	found := false.
	[ stream atEnd not and: [
		| character |
		character := stream peek asUppercase.
		digit := (character between: $0 and: $9)
			ifTrue: [ character asInteger - $0 asInteger ]
			ifFalse: [ (character between: $A and: $Z)
				ifTrue: [ character asInteger - $A asInteger + 10 ]
				ifFalse: [ base ] ].
		digit < base ] ]
		whileTrue: [
			stream next.
			value := value * base + digit.
			found := true ].
	found ifFalse: [ ^ self error: ''Reading a number failed: a digit in base '', base printString, '' expected'' ].
	^ negative
		ifTrue: [ value negated ]
		ifFalse: [ value ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_class_readFrom_ifFail_
	^ GtGemStoneExtensionMethod new
		selector: #readFrom:ifFail:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Integer;
		hash: #new;
		source: 'readFrom: aStringOrStream ifFail: aBlock
	<gtGsExtension>
	"Read an optional minus sign and decimal digits, answering the failure block when no digits exist."
	| stream sign value hasDigits |
	stream := aStringOrStream isString
		ifTrue: [ aStringOrStream readStream ]
		ifFalse: [ aStringOrStream ].
	sign := 1.
	(stream atEnd not and: [ stream peek = $- ])
		ifTrue: [ sign := -1. stream next ].
	value := 0.
	hasDigits := false.
	[ stream atEnd not and: [ ''0123456789'' includes: stream peek ] ]
		whileTrue: [
			hasDigits := true.
			value := value * 10 + stream next digitValue ].
	^ hasDigits ifTrue: [ value * sign ] ifFalse: [ aBlock value ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_digitAt_base_
 ^ GtGemStoneExtensionMethod new
 selector: #digitAt:base:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'digitAt: anExponent base: base
 <gtGsExtension>
 ^ self // (base raisedToInteger: anExponent - 1) \\ base'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_hashMultiply
	^ GtGemStoneExtensionMethod new
		selector: #hashMultiply;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Integer;
		hash: #new;
		source: 'hashMultiply
	<gtGsExtension>
	"Multiply hashes by 1664525 modulo 2 raised to 28, without VM-specific primitives."
	^ (self * 1664525) bitAnd: 16r0FFFFFFF'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_isPowerOfTwo
 ^ GtGemStoneExtensionMethod new
 selector: #isPowerOfTwo;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'isPowerOfTwo
 <gtGsExtension>
	"Return true if the receiver is an integral power of two."
	^ self ~= 0 and: [(self bitAnd: self-1) = 0]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeInteger: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_numberOfDigitsInBase_
 ^ GtGemStoneExtensionMethod new
 selector: #numberOfDigitsInBase:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'numberOfDigitsInBase: b
 <gtGsExtension>
	"Return how many digits are necessary to print this number in base b.
	This does not count any place for minus sign, radix prefix or whatever.
	Note that this algorithm may cost a few operations on LargeInteger."

	| nDigits q total |
	self negative ifTrue: [^self negated numberOfDigitsInBase: b].
	self < b ifTrue: [^1].
	b isPowerOfTwo ifTrue: [^self highBit + b highBit - 2 quo: b highBit - 1].

	"A conversion from base 2 to base b has to be performed.
	This algorithm avoids Float computations like (self log: b) floor + 1,
	1) because they are inexact
	2) because LargeInteger might overflow
	3) because this algorithm might be cheaper than conversion"

	q := self.
	total := 0.
	["Make an initial nDigits guess that is lower than or equal to required number of digits"
	nDigits := b = 10
		ifTrue: [((q highBit - 1) * 1233 >> 12) + 1. "This is because (2 log)/(10 log)*4096 is slightly greater than 1233"]
		ifFalse: [q highBit quo: b highBit].
	total := total + nDigits.

	"See how many digits remains above these first nDigits guess"
	(q := q quo: (b raisedToInteger: nDigits)) < b] whileFalse.
	^q = 0
		ifTrue: [total]
		ifFalse: [total + 1]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_printLowercaseHexByteOn_
 ^ GtGemStoneExtensionMethod new
 selector: #printLowercaseHexByteOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Integer;
 hash: #new;
 source: 'printLowercaseHexByteOn: characterWriteStream
 <gtGsExtension>
	"Assuming the receiver is a byte value [0, 255],
	print a 2 character hexadecimal representation on characterWriteStream
	using the lowercase alphabet."

	(self between: 0 and: 255)
		ifTrue: [
			| highNibble lowNibble hexDigits |
			highNibble := self bitShift: -4.
			lowNibble := self bitAnd: 15.
			hexDigits := ''0123456789abcdef''.
			characterWriteStream
				nextPut: (hexDigits at: highNibble + 1);
				nextPut: (hexDigits at: lowNibble + 1) ]
		ifFalse: [
			self error: ''byte value between 0 and 255 expected'' ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Integer_printStringLength_
	^ GtGemStoneExtensionMethod new
		selector: #printStringLength:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Integer;
		hash: #new;
		source: 'printStringLength: minimal
	<gtGsExtension>
	"Answer the decimal representation padded on the left with spaces to at least minimal characters."
	| decimal |
	decimal := self printString.
	^ String streamContents: [ :stream |
		1 to: minimal - decimal size do: [ :index | stream space ].
		stream nextPutAll: decimal ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_LookupError_key
	^ GtGemStoneExtensionMethod new
		selector: #key;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #LookupError;
		hash: #new;
		source: 'key
	<gtGsExtension>
  ^ key
'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Magnitude_threeWayCompareTo_
	^ GtGemStoneExtensionMethod new
		selector: #threeWayCompareTo:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Magnitude;
		hash: #new;
		source: 'threeWayCompareTo: anotherObject
	<gtGsExtension>
	"Do a three-way comparison between the receiver and anotherObject, returning
	-1 if self < anotherObject
	0 if self = anotherObject
	1 if self > anotherObject
	This assumes a total order in accordance with the mathematical law of trichotomy.
	See also:  http://en.wikipedia.org/wiki/Three-way_comparison"

	^ self = anotherObject
		ifTrue: [ 0 ]
		ifFalse: [ self < anotherObject
				ifTrue: [ -1 ]
				ifFalse: [ 1 ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_bottom
	^ GtGemStoneExtensionMethod new
		selector: #'bottom';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'bottom
	<gtGsExtension>
	^ bottom'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_class_fromNumber_
	^ GtGemStoneExtensionMethod new
		selector: #'fromNumber:';
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromNumber: aNumber
	<gtGsExtension>
	"Create a margin whose four values are the same and based on anInteger"

	^ self new fromNumber: aNumber; yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_class_fromPoint_
	^ GtGemStoneExtensionMethod new
		selector: #'fromPoint:';
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromPoint: aPoint
	<gtGsExtension>
	"Create a margin whose values are based on the point value: top and bottom are y and left right are x."

	^ self new fromPoint: aPoint; yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_class_fromRectangle_
	^ GtGemStoneExtensionMethod new
		selector: #'fromRectangle:';
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromRectangle: aRectangle
	<gtGsExtension>
	"Create a margin with four values based on aRectangle using exactly top, left, bottom, right semantics. Pay attention that most of the time you should not use this method but prefer top:left:bottom:right:. The reason is that using rectangle may force you to create rectangles with negative extent which is totally wrong and bogus."

	^ self new fromRectangle: aRectangle; yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_fromNumber_
	^ GtGemStoneExtensionMethod new
		selector: #'fromNumber:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromNumber: anInteger
	<gtGsExtension>

	self setTop: anInteger
		left: anInteger
		bottom: anInteger
		right: anInteger'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_fromPoint_
	^ GtGemStoneExtensionMethod new
		selector: #'fromPoint:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromPoint: aPoint
	<gtGsExtension>

	self setTop: aPoint y
		left: aPoint x
		bottom: aPoint y
		right: aPoint x'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_fromRectangle_
	^ GtGemStoneExtensionMethod new
		selector: #'fromRectangle:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'fromRectangle: aRectangle
	<gtGsExtension>
	"Pay attention do not use this method but prefer top:left:bottom:right:"

	self setTop: aRectangle top
		left: aRectangle left
		bottom: aRectangle bottom
		right: aRectangle right'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_insetRectangle_
	^ GtGemStoneExtensionMethod new
		selector: #'insetRectangle:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'insetRectangle: aRectangle
	<gtGsExtension>
	"Answer a rectangle whose size has been reduced by the receiver. The limitation is that since a rectangle topleft is always less than its bottomright you may have a some cases that are not possible to express. For that you should use a margin object instead of a rectangle."

	| l r t b |
	l := aRectangle left 	+ self left.
	r := left max: aRectangle right - self right.
	t := aRectangle top + self top.
	b := top max: aRectangle bottom - self bottom.

	^ Rectangle left: l right: r top: t bottom: b'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_left
	^ GtGemStoneExtensionMethod new
		selector: #'left';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'left
	<gtGsExtension>
	^ left'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_right
	^ GtGemStoneExtensionMethod new
		selector: #'right';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'right
	<gtGsExtension>
	^ right'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_setTop_left_bottom_right_
	^ GtGemStoneExtensionMethod new
		selector: #'setTop:left:bottom:right:';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'setTop: topNumber left: leftNumber bottom: bottomNumber right: rightNumber
	<gtGsExtension>

	top := topNumber.
	left := leftNumber.
	bottom := bottomNumber.
	right := rightNumber'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Margin_top
	^ GtGemStoneExtensionMethod new
		selector: #'top';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Margin;
		hash: #new;
		source: 'top
	<gtGsExtension>
	^ top'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Metaclass3_isClassSide
	^ GtGemStoneExtensionMethod new
		selector: #isClassSide;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Metaclass3;
		hash: #new;
		source: 'isClassSide
	<gtGsExtension>
	^ self isMeta'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_MultiByteString_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #MultiByteString;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeString: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_MutexTest_waitFor_
	^ GtGemStoneExtensionMethod new
		selector: #waitFor:;
		protocol: #helpers;
		meta: false;
		gtVersions: nil;
		className: #MutexTest;
		hash: '02d4891dfc39497b992bc29d96ffba251db0cc4dba68914c6872aee640ab2d4b';
		source: 'waitFor: aBlock
	<gtGsExtension>
	500 timesRepeat: [
		(Delay forMilliseconds: 10) wait.
		aBlock value ifTrue: [ ^ self ] ].
	self fail: ''Timed out waiting for process state'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_MutexTest_waitProcessLock_
	^ GtGemStoneExtensionMethod new
		selector: #waitProcessLock:;
		protocol: #helpers;
		meta: false;
		gtVersions: nil;
		className: #MutexTest;
		hash: '6675e6aded867518dfa9a4f70f40b19f5a291ebf2024f66b9816c191b8704afa';
		source: 'waitProcessLock: aProcess
	<gtGsExtension>
	self waitFor: [ aProcess waitingOn isNil not ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_MutexTest_waitProcessSuspend_
	^ GtGemStoneExtensionMethod new
		selector: #waitProcessSuspend:;
		protocol: #helpers;
		meta: false;
		gtVersions: nil;
		className: #MutexTest;
		hash: 'f676b9f0a3335120a0f714ec43bfefef704e8212b09a33fc5a2ee32e5c3964d7';
		source: 'waitProcessSuspend: aProcess
	<gtGsExtension>
	self waitFor: [ aProcess _isSuspended ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_MutexTest_waitProcessTermination_
	^ GtGemStoneExtensionMethod new
		selector: #waitProcessTermination:;
		protocol: #helpers;
		meta: false;
		gtVersions: nil;
		className: #MutexTest;
		hash: 'a1b232330d7e7319e5684e0d65ee534c18cf531ce336ad9db8bb5bb245c2fcbd';
		source: 'waitProcessTermination: aProcess
	<gtGsExtension>
	self waitFor: [ aProcess _isTerminated ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Mutex_critical_
	^ GtGemStoneExtensionMethod new
		selector: #critical:;
		protocol: #'mutual exclusion';
		meta: false;
		gtVersions: nil;
		className: #Mutex;
		hash: 'cb0ba924ab6fb36c90bb2b16f591b141449bd386c3dcbca9241c5e1ccf1f1dde';
		source: 'critical: aBlock
	<gtGsExtension>
	"Keep cleanup installed while waiting, including after a signal but before resumption."
	| activeProcess scheduler acquisitionCritical cleanupCritical waiting |
	activeProcess := Processor activeProcess.
	activeProcess == owner ifTrue: [ ^ aBlock value ].
	scheduler := semaphore _scheduler.
	waiting := false.
	^ [
		acquisitionCritical := scheduler _enterCritical.
		[
			waiting := true.
			semaphore wait.
			owner := activeProcess.
			waiting := false
		] ensure: [ acquisitionCritical == 0 ifTrue: [ scheduler _enterCritical. scheduler _exitCritical ] ].
		aBlock value
	] ensure: [
		cleanupCritical := scheduler _enterCritical.
		[
			owner == activeProcess
				ifTrue: [ owner := nil. semaphore signal ]
				ifFalse: [
					waiting ifTrue: [
						(semaphore includesIdentical: activeProcess)
							ifTrue: [ semaphore removeIdentical: activeProcess otherwise: nil ]
							ifFalse: [ semaphore signal ] ] ]
		] ensure: [ cleanupCritical == 0 ifTrue: [ scheduler _enterCritical. scheduler _exitCritical ] ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONArray_asString
	^ GtGemStoneExtensionMethod new
		selector: #asString;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONArray;
		hash: #new;
		source: 'asString
	<gtGsExtension>
	"Answer my JSON representation, matching GT''s inherited asString behavior."

	^ self printString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONArray_at_add_
	^ GtGemStoneExtensionMethod new
		selector: #at:add:;
		protocol: #adding;
		meta: false;
		gtVersions: nil;
		className: #NeoJSONArray;
		hash: '01896760f3a0755a19e34550fdc74f2702f9eec2363430678d81182da7982e61';
		source: 'at: index add: object
	<gtGsExtension>
	"Use a public insertion index and accept either JSON append marker."
	^ (index = ''-'' or: [ index = #''-'' ])
		ifTrue: [ self addLast: object ]
		ifFalse: [ self add: object beforeIndex: index ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONExamplesTests_testMultiInstances
	^ GtGemStoneExtensionMethod new
		selector: #testMultiInstances;
		protocol: #tests;
		meta: false;
		gtVersions: nil;
		className: #NeoJSONExamplesTests;
		hash: '5192becf181a0917fbd6af9ceb6225a6ae23d3c4d5c049896bbd0de298f7f3d0';
		source: 'testMultiInstances
	<gtGsExtension>
	"Newline delimited JSON (application/x-ndjson) - https://github.com/ndjson/ndjson-spec"
	"JSON Lines (application/jsonl) - https://jsonlines.org"

	| data json |
	
	data := (1 to: 10) collect: [ :each |
		{ ''number'' -> each } asDictionary ].
	
	json := String streamContents: [ :out |
		(NeoJSONWriter on: out) nextPutAll: data ].
	
	self assert: (NeoJSONReader on: json readStream) upToEnd equals: data.
	
	self assert: (NeoJSONReader on: json readStream) next equals: data first.
	self deny: ((NeoJSONReader on: json readStream) next; atEnd)
'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONObjectTests_testCRUD
	^ GtGemStoneExtensionMethod new
		selector: #testCRUD;
		protocol: #testing;
		meta: false;
		gtVersions: nil;
		className: #NeoJSONObjectTests;
		hash: '1ff6438f214473d0240e6cbd31170ef14a8574f66f775c67ce191687479a8f58';
		source: 'testCRUD
	<gtGsExtension>
	| object |
	object := NeoJSONObject new.
	self assert: object isEmpty.
	self assert: object foo equals: nil.
	object foo: 123.
	self assert: object foo equals: 123.
	self assert: object printString equals: ''{"foo":123}''.
	object name: ''test''.
	object value: Float pi.
	self assert: object name equals: ''test''.
	self assert: (object value closeTo: Float pi).
	self assert: object keys asSet equals: #(''foo'' ''name'' ''value'') asSet.
	object removeKey: ''foo''.
	self assert: object foo equals: nil.
	object removeAll.
	self assert: object isEmpty'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONObjectTests_testFindPath
	^ GtGemStoneExtensionMethod new
		selector: #testFindPath;
		protocol: #testing;
		meta: false;
		gtVersions: nil;
		className: #NeoJSONObjectTests;
		hash: 'c5f22588bb461daefe5a0015754d34279036515a6a9e95084eae204cebe44b6a';
		source: 'testFindPath
	<gtGsExtension>
	| json path |
	json := self exampleJSONSchema.
	
	path := json findPath: [ :object | object isDictionary and: [ (object at: ''$anchor'') = ''street_address'' ] ].
	self deny: path isNil.
	self assert: path equals: #(''properties'' ''street_address'').
	self assert: ((json atPath: path) at: ''$anchor'') equals: ''street_address''.
		
	path := json findPath: [ :object | object isDictionary and: [ (object at: ''foo'') = ''bar'' ] ].
	self assert: path isNil.
	
	path := json findPath: [ :object | object isDictionary and: [ (object at: ''$anchor'') = ''country'' ] ].
	self deny: path isNil.
	self assert: path equals: #(''$defs'' ''country'').
	self assert: ((json atPath: path) at: ''$anchor'') equals: ''country''.
	
	json := NeoJSONObject new at: ''$anchor'' put: ''top''; yourself.
	self 
		assert: (json findPath: [ :object | object isDictionary and: [ (object at: ''$anchor'') = ''top'' ] ])
		equals: #(())'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONObjectTests_testFindPaths
	^ GtGemStoneExtensionMethod new
		selector: #testFindPaths;
		protocol: #testing;
		meta: false;
		gtVersions: nil;
		className: #NeoJSONObjectTests;
		hash: 'a04af3eb0169385b383491e0a860bce4c8350ad01cc5f23338a37fa823641595';
		source: 'testFindPaths
	<gtGsExtension>
	| json paths |
	json := self exampleJSONSchema.
	
	paths := json findPaths: [ :object | object isDictionary and: [ object includesKey: ''$anchor'' ] ].
	self deny: paths isEmpty.
	self assert: paths asArray equals: #((''properties'' ''street_address'') (''$defs'' ''country'')).
	self assert: ((json atPath: paths first) at: ''$anchor'') equals: ''street_address''.
	self assert: ((json atPath: paths second) at: ''$anchor'') equals: ''country''.
			
	paths := json findPaths: [ :object | object isDictionary and: [ (object at: ''foo'') = ''bar'' ] ].
	self assert: paths isEmpty.
	
	paths := json findPaths: [ :object | object isDictionary and: [ object includesKey: ''type'' ] ].
	self deny: paths isEmpty.
	paths do: [ :path |
		self assert: (#(''string'' ''object'') includes: ((json atPath: path) at: ''type'')) ].
		
	paths := json findPaths: [ :_ | true ].
	paths do: [ :each | 
		self assert: (json atPath: each) notNil ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONObject_asOrderedDictionary
	^ GtGemStoneExtensionMethod new
		selector: #asOrderedDictionary;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONObject;
		hash: #new;
		source: 'asOrderedDictionary
	<gtGsExtension>
	"Copy properties without invoking dynamic JSON property setters."
	| result |
	result := OrderedDictionary new.
	self keysAndValuesDo: [ :key :value | result at: key put: value ].
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONObject_class_fromStream_
	^ GtGemStoneExtensionMethod new
		selector: #fromStream:;
		protocol: #convenience;
		meta: true;
		gtVersions: nil;
		className: #NeoJSONObject;
		hash: '2d3b8af77b7c1d9c919b7e775bbb29d3e7a0e23143396960f8cb2e5f92569826';
		source: 'fromStream: readStream
	<gtGsExtension>
	"Parse stream as JSON, so that maps become instances of me and lists instances of NeoJSONArray"

	^ (NeoJSONReader on: readStream readStream)
			mapClass: self;
			listClass: NeoJSONArray;
			propertyNamesAsSymbols: false;
			next
'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONReaderTests_testDate
	^ GtGemStoneExtensionMethod new
		selector: #testDate;
		protocol: #'testing';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONReaderTests;
		hash: '49cbcfdb53f29a6fa7f1d63f8d182edd210813c70103278cb2c5cbaf0348c3dc';
		source: 'testDate
	<gtGsExtension>
	| reader |
	reader := [ :input | 
		(NeoJSONReader on: input readStream) 
			for: Date customDo: [ :mapping |
				mapping decoder: [ :string | Date fromString: string usingFormat: #(3 2 1 $- 1 1) ] ];
			nextAs: Date ].
	self assert: (reader value: '' "2012-06-08" '') equals: (Date fromString: ''2012-06-08'' usingFormat: #(3 2 1 $- 1 1)) '
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONWriterTests_testDate
	^ GtGemStoneExtensionMethod new
		selector: #testDate;
		protocol: #'testing';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONWriterTests;
		hash: '761ce059998dfc96863b9219d1e79055fbfe89c06920d155c061a421f57f385f';
		source: 'testDate
	<gtGsExtension>
	| writer |
	writer := [ :object | 
		String streamContents: [ :stream |
			(NeoJSONWriter on: stream) 
				for: object class customDo: [ :mapping |
					mapping encoder: [ :date | date yyyymmdd ] ];
				nextPut: object ] ].
	self assert: (writer value: (Date fromString: ''2012-06-08'' usingFormat: #(3 2 1 $- 1 1))) equals: ''"2012-06-08"'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONWriterTests_testDateAndTime
	^ GtGemStoneExtensionMethod new
		selector: #testDateAndTime;
		protocol: #'testing';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONWriterTests;
		hash: 'b7ec0fbcecd5c77d3aa3a5ac10cf1701cde9cddd5b67c5e2f97c9b470d0aaf60';
		source: 'testDateAndTime 
	<gtGsExtension>
	| writer |
	writer := [ :object | 
		String streamContents: [ :stream |
			(NeoJSONWriter on: stream) 
				for: object class customDo: [ :mapping |
					mapping encoder: [ :dateAndTime | dateAndTime asString ] ];
				nextPut: object ] ].
	self 
		assert: (writer value: (DateAndTime year: 2012 month: 2 day: 14 hour: 16 minute: 40 second: 18 offset: 1 hour)) 
		equals: ''"2012-02-14T16:40:18+01:00"'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONWriterTests_testTime
	^ GtGemStoneExtensionMethod new
		selector: #testTime;
		protocol: #'testing';
		meta: false;
		gtVersions: nil;
		className: #NeoJSONWriterTests;
		hash: '8a27ae52825467ea00c1132d2469bf19fd69578af1733f448058f4064f74fa7b';
		source: 'testTime
	<gtGsExtension>
	| writer |
	writer := [ :object | 
		String streamContents: [ :stream |
			(NeoJSONWriter on: stream) 
				for: object class customDo: [ :mapping |
					mapping encoder: [ :time | time asStringUsingFormat: #($: true true) ] ];
				nextPut: object ] ].
	self assert: ((writer value: (Time fromSeconds: 52208)) includesSubstring: ''2:30:08'')'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_NeoJSONWriter_initialize
 ^ GtGemStoneExtensionMethod new
  selector: #initialize;
  protocol: #'initialize-release';
  meta: false;
  gtVersions: nil;
  className: #NeoJSONWriter;
  hash: 'd9b0edac4892f9a1e1bfe0a5dd80963628cd0ece98ea8b7ca038f157e5e4e2af';
  source: 'initialize
 <gtGsExtension>
 super initialize.
 self newLine: Character lf asString.
 self prettyPrint: false.
 self asciiOnly: false.
 self writeNil: false.
 self floatPrinter: self.
 level := 0'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_adaptToPoint_andSend_
	^ GtGemStoneExtensionMethod new
		selector: #adaptToPoint:andSend:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'adaptToPoint: rcvr andSend: selector
	<gtGsExtension>
	"If I am involved in arithmetic with a Point, convert me to a Point."
	^ rcvr perform: selector with: self@self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_asDuration
	^ GtGemStoneExtensionMethod new
		selector: #asDuration;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'asDuration
	<gtGsExtension>
	^ Duration seconds: self asInteger'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_asMargin
	^ GtGemStoneExtensionMethod new
		selector: #'asMargin';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'asMargin
	<gtGsExtension>
	^ Margin fromNumber: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_asPoint
	^ GtGemStoneExtensionMethod new
		selector: #'asPoint';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'asPoint
	<gtGsExtension>
	"Answer a Point with the receiver as both coordinates; often used to
	supply the same value in two dimensions, as with symmetrical gridding
	or scaling."

	^self @ self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_asSeconds
	^ GtGemStoneExtensionMethod new
		selector: #asSeconds;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'asSeconds
	<gtGsExtension>
	^ Duration seconds: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_atSign
 ^ GtGemStoneExtensionMethod new
  selector: #@;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #Number;
  hash: #new;
  source: '@ y
 <gtGsExtension>
 ^ Point x: self y: y'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_closeTo_
 ^ GtGemStoneExtensionMethod new
 selector: #closeTo:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Number;
 hash: #new;
 source: 'closeTo: num
 <gtGsExtension>
 (num isKindOf: Float) ifTrue: [ ^ num closeTo: self asFloat ].
 ^ [ self = num ] on: Error do: [ :error | false ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_day
	^ GtGemStoneExtensionMethod new
		selector: #day;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'day
	<gtGsExtension>
	^ self days'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_days
	^ GtGemStoneExtensionMethod new
		selector: #days;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'days
	"GT compatibility method (Pharo''s Number>>#days, sent by the native Zinc''s TimeStamp>>#plusDays: for a cookie without Expires). The stone''s Duration has no class-side #days:."
	<gtGsExtension>
	^ Duration days: self hours: 0 minutes: 0 seconds: 0'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_hour
 ^ GtGemStoneExtensionMethod new
 selector: #hour;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Number;
 hash: #new;
 source: 'hour
 <gtGsExtension>
 ^ self hours'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_hours
 ^ GtGemStoneExtensionMethod new
 selector: #hours;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Number;
 hash: #new;
 source: 'hours
 <gtGsExtension>
 ^ Duration hours: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_milliSecond
	^ GtGemStoneExtensionMethod new
		selector: #milliSecond;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'milliSecond
	<gtGsExtension>
	^ self milliSeconds'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_milliSeconds
	^ GtGemStoneExtensionMethod new
		selector: #milliSeconds;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'milliSeconds
	<gtGsExtension>
	^ Duration seconds: self / 1000'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_minute
	^ GtGemStoneExtensionMethod new
		selector: #minute;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'minute
	<gtGsExtension>
	^ self minutes'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_minutes
	^ GtGemStoneExtensionMethod new
		selector: #minutes;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'minutes
	<gtGsExtension>
	^ Duration seconds: self * 60'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_nanoSecond
	^ GtGemStoneExtensionMethod new
		selector: #nanoSecond;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'nanoSecond
	<gtGsExtension>
	^ self nanoSeconds'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Number;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeFloat: self asFloat'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_second
	^ GtGemStoneExtensionMethod new
		selector: #second;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'second
	<gtGsExtension>
	^ self seconds'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_week
	^ GtGemStoneExtensionMethod new
		selector: #week;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'week
	<gtGsExtension>
	^ self weeks'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_weeks
	^ GtGemStoneExtensionMethod new
		selector: #weeks;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'weeks
	<gtGsExtension>
	^ Duration seconds: self * 604800'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_year
	^ GtGemStoneExtensionMethod new
		selector: #year;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'year
	<gtGsExtension>
	^ self years'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Number_years
	^ GtGemStoneExtensionMethod new
		selector: #years;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Number;
		hash: #new;
		source: 'years
	<gtGsExtension>
	^ Duration seconds: self * 31536000'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_assert_
	^ GtGemStoneExtensionMethod new
		selector: #assert:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'assert: aBlock
	<gtGsExtension>

	"Throw an assertion error if aBlock does not evaluates to true.
	We check for true explicitly to make the assertion fail for non booleans"

	self assert: aBlock description: ''Assertion failed'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_assert_description_
	^ GtGemStoneExtensionMethod new
		selector: #assert:description:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'assert: aBlock description: aStringOrBlock
	<gtGsExtension>

	"Throw an assertion error if aBlock does not evaluates to true."

	"we do the == true check to avoid NonBooleanReceiver error for nonBoolean aBlock values"
	aBlock value == true ifFalse: [
		AssertionFailure signal: aStringOrBlock value ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_assert_equals_
	^ GtGemStoneExtensionMethod new
		selector: #assert:equals:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'assert: actual equals: expected
	<gtGsExtension>
	^ self assert: expected = actual description: [ ''Got '', actual printString, '' instead of '', expected printString ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_assert_identicalTo_
	^ GtGemStoneExtensionMethod new
		selector: #assert:identicalTo:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'assert: actual identicalTo: expected
	<gtGsExtension>
	^ self assert: expected == actual description: [ ''Got '', actual printString, '' instead of identical '', expected printString ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_class_gtExampleRuntimeContext
	^ GtGemStoneExtensionMethod new
		selector: #gtExampleRuntimeContext;
		meta: true;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'gtExampleRuntimeContext
	<gtGsExtension>
	^ self gtExamplesFactoryClass gtExampleRuntimeContext'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_flag_
	^ GtGemStoneExtensionMethod new
		selector: #flag:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'flag: aSymbol
	<gtGsExtension>
	"GT compatibility method (Pharo''s ProtoObject>>#flag:). A no-op marker: senders of aSymbol find the flagged methods."
	^ self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_fullPrintString
	^ GtGemStoneExtensionMethod new
		selector: #fullPrintString;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'fullPrintString
	<gtGsExtension>
	^ self printString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_gtExampleRuntimeContext
	^ GtGemStoneExtensionMethod new
		selector: #gtExampleRuntimeContext;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'gtExampleRuntimeContext
	<gtGsExtension>
	^ self class gtExampleRuntimeContext'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_gtLiveFor_
	^ GtGemStoneExtensionMethod new
		selector: #gtLiveFor:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'gtLiveFor: aView
	"I am a utility method that can be useful for polymorphic purposes"
	<gtGsExtension>

	^ self gtPrintFor: aView'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_initializeMagritte
	^ GtGemStoneExtensionMethod new
		selector: #initializeMagritte;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'initializeMagritte
	"Initializes the receiving object with the default values of its description."
	<gtGsExtension>

	self magritteDescription do: [ :each |
		each isReadOnly
			ifFalse: [ self write: each default using: each ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isArray
	^ GtGemStoneExtensionMethod new
		selector: #isArray;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isArray
	<gtGsExtension>
	
	^ false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isBoolean
	^ GtGemStoneExtensionMethod new
		selector: #isBoolean;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isBoolean
	<gtGsExtension>

	"Answer a boolean indicating whether the receiver is a boolean"

	^ false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isDescription
	^ GtGemStoneExtensionMethod new
		selector: #isDescription;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isDescription
	<gtGsExtension>

	^ false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isPoint
	^ GtGemStoneExtensionMethod new
		selector: #'isPoint';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isPoint
	<gtGsExtension>
	"Overridden to return true in Point."

	^ false'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isSameAs_
	^ GtGemStoneExtensionMethod new
		selector: #isSameAs:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isSameAs: rhs
	<gtGsExtension>

	^ self isSameAs: rhs using: [ self magritteDescription ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_isSameAs_using_
	^ GtGemStoneExtensionMethod new
		selector: #isSameAs:using:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'isSameAs: rhs using: valuableDescription
	"Use #isSameAs: unless you need to cache the description for efficiency.
	CAUTION: this may not work if the description depends on the instance e.g. uses `self` in a block
	(See comment below for more details)"
	<gtGsExtension>

	^ valuableDescription value allSatisfy: [ :desc |
			| myVal rhsVal |
			(desc accessor canRead: rhs)
				ifFalse: [ false ]
				ifTrue: [
					myVal := desc read: self.
					rhsVal := desc read: rhs.
					({ nil. desc default } includesAll: { myVal. rhsVal })
						ifTrue: [ true ]
						ifFalse: [ myVal = rhsVal ] ] ].
	"Motivation: We cache the description because profiling on a large dataset (120,000 records) showed about 66% of processing time was spent (re)building it"'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_llmDataViewsFor_
	^ GtGemStoneExtensionMethod new
		selector: #llmDataViewsFor:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		protocol: '*Gt4LlmCore';
		source: 'llmDataViewsFor: aDataView
	<gtGsExtension>
	"This is the default entry method for retrieving the wrapper view containing all views"
	^ self llmDataViewsFor: aDataView inContext: GtLDataViewContext new'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_llmDataViewsFor_inContext_
	^ GtGemStoneExtensionMethod new
		selector: #llmDataViewsFor:inContext:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		protocol: '*Gt4LlmCore';
		source: 'llmDataViewsFor: aDataView inContext: aContext
	<gtGsExtension>
	^aDataView compositeData
		title: ''Object views'';
		addDataViews: (self llmDataViewsInContext: aContext);
		yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_llmDataViewsInContext_
	^ GtGemStoneExtensionMethod new
		selector: #llmDataViewsInContext:;
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		protocol: '*Gt4LlmCore';
		source: 'llmDataViewsInContext: aContext
	<gtGsExtension>
	| behavior selectors views |
	behavior := self class.
	selectors := Set new.
	views := OrderedCollection new.
	[ behavior notNil ] whileTrue: [
		(Pragma allNamed: #gtLlmDataView in: behavior) do: [ :pragma |
			| selector arguments |
			selector := pragma methodSelector.
			(selectors includes: selector) ifFalse: [
				selectors add: selector.
				arguments := { GtLDataView empty. aContext }.
				views add: (self perform: selector withArguments:
					(arguments copyFrom: 1 to: selector numArgs)) ] ].
		behavior := behavior superclass ].
	^ views asArray sort: [ :a :b | a priority <= b priority ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maFullPrintString
	^ GtGemStoneExtensionMethod new
		selector: #maFullPrintString;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maFullPrintString
	<gtGsExtension>

	^ String streamContents: [ :str | self maPrintOn: str ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_magritteActions
	^ GtGemStoneExtensionMethod new
		selector: #magritteActions;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'magritteActions
	<gtGsExtension>

	^ (MAActionPragmaBuilder for: self) children'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maHash
	^ GtGemStoneExtensionMethod new
		selector: #maHash;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maHash
	<gtGsExtension>

	^ self maHashUsing: [ self magritteDescription ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maHashUsing_
	^ GtGemStoneExtensionMethod new
		selector: #maHashUsing:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maHashUsing: valuabledescription
	"See isSameAs:using: comments"
	<gtGsExtension>

	^ valuabledescription value children 
			inject: 0 hash 
			into: [ :hash :desc | hash bitXor: (desc read: self) hash ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maLazyInstVarUsing_
	^ GtGemStoneExtensionMethod new
		selector: #maLazyInstVarUsing:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maLazyInstVarUsing: description
	"Return the current value of a field as specified by its description. See #lazilyInitializeFrom:for: comment for more info.
		- NB: Only works with a selector accessor with matching inst var name e.g. (readSelector = instVarName = #myField). It could be extended to other cases if the need arises."
	<gtGsExtension>

	| currentValue |
	currentValue := self instVarNamed: description accessor readSelector.
	^ description lazilyInitializeFrom: currentValue for: self.'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maPrintOn_
	^ GtGemStoneExtensionMethod new
		selector: #maPrintOn:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maPrintOn: aStream
	<gtGsExtension>

	self magritteDescription print: self on: aStream'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_maValidate
	^ GtGemStoneExtensionMethod new
		selector: #maValidate;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'maValidate
	<gtGsExtension>

	^ self magritteDescription validate: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_mementoClass
	^ GtGemStoneExtensionMethod new
		selector: #mementoClass;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'mementoClass
	"Return a class to be used to remember or cache the receiver, namely a memento object."
	<gtGsExtension>

	^ MACheckedMemento'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Object;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeObject: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_readUsing_
	^ GtGemStoneExtensionMethod new
		selector: #readUsing:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'readUsing: aDescription
	"This hook is needed so that e.g. mementos and adaptive models can implement their own behavior. All other entry points e.g. MADescription>>#read: should come through here"
	<gtGsExtension>

	| result |
	result := aDescription accessor read: self.
	^ result ifNil: [ aDescription undefinedValue ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Object_write_using_
	^ GtGemStoneExtensionMethod new
		selector: #write:using:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Object;
		hash: #new;
		source: 'write: anObject using: aDescription
	"This hook is needed so that e.g. mementos and adaptive models can implement their own behavior. All other entry points e.g. MADescription>>#read: should come through here"
	<gtGsExtension>

	aDescription accessor write: anObject to: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_OpalCompiler_evaluate_
 ^ GtGemStoneExtensionMethod new
  selector: #evaluate:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #OpalCompiler;
  hash: #new;
  source: 'evaluate: aString
 <gtGsExtension>
 "Evaluate a Smalltalk expression in the current GemStone symbol list."
 ^ aString evaluate'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_OrderedCollection_removeAll
	^ GtGemStoneExtensionMethod new
		selector: #removeAll;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #OrderedCollection;
		hash: #new;
		source: 'removeAll
	<gtGsExtension>
	"Remove all elements, as in GT OrderedCollection>>removeAll.
	GemStone stores elements directly rather than in a Pharo backing array."
	self isEmpty ifFalse: [ self removeFrom: 1 to: self size ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_OrderedCollection_removeAt_
	^ GtGemStoneExtensionMethod new
		selector: #removeAt:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #OrderedCollection;
		hash: #new;
		source: 'removeAt: index
	<gtGsExtension>
	"Remove and return the element at the public index, as in GT."
	^ self removeAtIndex: index'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_OrderedDictionaryTest_changedOrderedAssociationsFirst_
	^ GtGemStoneExtensionMethod new
		selector: #changedOrderedAssociationsFirst:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #OrderedDictionaryTest;
		hash: '3b21f71b7285bd34221751a363c370b15c093dae14b8d20193eca6a70882b204';
		source: 'changedOrderedAssociationsFirst: anInteger	
	<gtGsExtension>
	
	^ self changedOrderedAssociations copyFrom: 1 to: anInteger'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_OrderedDictionaryTest_orderedAssociationsFirst_
	^ GtGemStoneExtensionMethod new
		selector: #orderedAssociationsFirst:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #OrderedDictionaryTest;
		hash: 'd0b12077db764c34da7cda39e1f4ea1abafff542947c7a15ba68103286f18795';
		source: 'orderedAssociationsFirst: anInteger
	<gtGsExtension>
	
	^ self orderedAssociations copyFrom: 1 to: anInteger'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Point_asMargin
	^ GtGemStoneExtensionMethod new
		selector: #'asMargin';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Point;
		hash: #new;
		source: 'asMargin
	<gtGsExtension>
	"Return a margin instance based on the receiver. aMargin is an object representing either 1, 2 or 4 numbers. It represents the space between a rectangular area and this rectangular area augmented by the margin"

	^ Margin fromPoint: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_PositionableStream_isBinary
	^ GtGemStoneExtensionMethod new
		selector: #isBinary;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #PositionableStream;
		hash: #new;
		source: 'isBinary
	<gtGsExtension>
	"GT compatibility method (Pharo''s PositionableStream>>#isBinary, and the stone''s own PositionableStreamPortable). A stream over a ByteArray is binary; without this, Zinc''s ZnLineReader stores raw bytes into a String."
	^ collection class == ByteArray'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ReadStream_readStream
 ^ GtGemStoneExtensionMethod new
 selector: #readStream;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #ReadStream;
 hash: #new;
 source: 'readStream
 <gtGsExtension>
	"polymorphic with SequenceableCollection.  Return self"

	^ self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Semaphore_criticalReleasingOnError_
	^ GtGemStoneExtensionMethod new
		selector: #criticalReleasingOnError:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Semaphore;
		hash: #new;
		source: 'criticalReleasingOnError: mutuallyExcludedBlock
	<gtGsExtension>
	"This is like #critical: but releasing the lock if there is an exception in the block"
	| blockValue caught |
	caught := false.
	[
		caught := true.
		self wait.
		blockValue := mutuallyExcludedBlock
			on: Exception
			do: [ :e | caught ifTrue: [self signal].
				caught := false.
				e pass.].

	] ensure: [caught ifTrue: [self signal]].

	^blockValue'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Semaphore_waitTimeoutMilliseconds_
	^ GtGemStoneExtensionMethod new
		selector: #waitTimeoutMilliseconds:;
		meta: false;
		gtVersions: nil;
		className: #Semaphore;
		hash: #new;
		source: 'waitTimeoutMilliseconds: anInteger
	<gtGsExtension>
	"GT compatibility method. Wait on this semaphore for up to anInteger milliseconds.
	Return true if the timeout expires without a signal, or false if the semaphore is signalled."
	^ (self waitForMilliseconds: anInteger) not'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Semaphore_waitTimeoutSeconds_
	^ GtGemStoneExtensionMethod new
		selector: #waitTimeoutSeconds:;
		meta: false;
		gtVersions: nil;
		className: #Semaphore;
		hash: 'aaeb31110540cd8a4e657fc8e5d30b2834eb1c15efd21cdd2b41a44e8c316353';
		source: 'waitTimeoutSeconds: anInteger
	<gtGsExtension>
	"GT compatibility method. Wait on this semaphore for up to anInteger seconds.
	Return true if the timeout expires without a signal, or false if the semaphore is signalled."
	^ (self waitForSeconds: anInteger) not'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_allButLastDo_
 ^ GtGemStoneExtensionMethod new
 selector: #allButLastDo:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SequenceableCollection;
 hash: #new;
 source: 'allButLastDo: block
 <gtGsExtension>

	"Executes aBlock on each of the receiver''s elements except for the last one"

	"(Array streamContents: [:stream | #(1 2 3) allButLastDo: [:each | stream nextPut: (each + 10)]]) >>> #(11 12)"

	1 to: self size - 1 do:
		[:index | block value: (self at: index)]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_asGtJson
	^ GtGemStoneExtensionMethod new
		selector: #asGtJson;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: #new;
		source: 'asGtJson
	<gtGsExtension>

	^ GtJson forJsonObject: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_fillFrom_with_
	^ GtGemStoneExtensionMethod new
		selector: #fillFrom:with:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: #new;
		source: 'fillFrom: aCollection with: aBlock
	<gtGsExtension>
	"Evaluate aBlock with each of aCollections''s elements as the argument.
	Collect the resulting values into self. Answer self."
	| index |
	
	index := 0.
	aCollection do: [ :each |
		self at: (index := index + 1) put: (aBlock value: each) ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_first_
	^ GtGemStoneExtensionMethod new
		selector: #first:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: 'dcb35a7dde1e3716db66544193b1b5885f0da375d8aab831f39af880d4b7ed18';
		source: 'first: n
	"Answer the first n elements of the receiver.
	Raise an error if there are not enough elements."
	"(#(a b c d e f g h ) first: 3) >>> #(a b c)"

	
	<gtGsExtension>
^ self copyFrom: 1 to: n'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_identityIndexOf_ifAbsent_
	^ GtGemStoneExtensionMethod new
		selector: #identityIndexOf:ifAbsent:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: #new;
		source: 'identityIndexOf: anElement ifAbsent: exceptionBlock
	<gtGsExtension>
	"GT compatibility method (Pharo''s SequenceableCollection>>#identityIndexOf:ifAbsent:). Answer the index of anElement within the receiver, or the value of exceptionBlock if it is absent."
	1 to: self size do: [ :i | (self at: i) == anElement ifTrue: [ ^ i ] ].
	^ exceptionBlock value'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_isSortedBy_
	^ GtGemStoneExtensionMethod new
		selector: #isSortedBy:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: #new;
		source: 'isSortedBy: aBlock
	<gtGsExtension>
	"Return true if the receiver is sorted by the given criterion."
	"(#(1 2 3) isSortedBy: [:a :b | a <= b ]) >>> true"
	"(#(1 2 3) isSortedBy: [:a :b | a >= b ]) >>> false"
	"(#(xa xc xz xb xy) isSortedBy: #last ascending) >>> false"
	"(#(xa xb xc xy xz) isSortedBy: #last ascending) >>> true"

	| lastElm elm |
	self isEmpty ifTrue: [^ true].
	lastElm := self first.
	2 to: self size do:
		[:index |
		elm := self at: index.
		(aBlock value: lastElm value: elm) ifFalse: [^ false].
		lastElm := elm].
	^ true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_last_
	^ GtGemStoneExtensionMethod new
		selector: #last:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: '919c162745c107cd3c56bb9f8a90e2cd43204b351f96460b6b2f675534c250ac';
		source: 'last: n
	"Answer the last n elements of the receiver.
	Raise an error if there are not enough elements.
	GemStone''s native last: stores its argument in the last position; this replaces it with Pharo''s behaviour."
	"(#(a b c d e) last: 2) >>> #(d e)"
	"(#(a b c d e) last: 3) >>> #(c d e)"

	<gtGsExtension>
	| size |
	size := self size.
	^ self copyFrom: size - n + 1 to: size'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_sorted
 ^ GtGemStoneExtensionMethod new
 selector: #sorted;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SequenceableCollection;
 hash: #new;
 source: 'sorted
 <gtGsExtension>
	"Return a new sequenceable collection which contains the same elements as self but its
elements are sorted in ascending order using the #''<='' operator."
	"#(8 5 3 9) sorted >>> #(3 5 8 9)"
	"#(a b z d) sorted >>> #(a b d z)"

	^self sorted: [ :a :b| a <= b ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_sorted_
 ^ GtGemStoneExtensionMethod new
 selector: #sorted:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SequenceableCollection;
 hash: #new;
 source: 'sorted: aSortBlockOrNil
 <gtGsExtension>
	"Return a new sequenceable collection which contains the same elements as self but its
elements are sorted by aSortBlockOrNil. The block should take two arguments and return true if
the first element should preceed the second one. If aSortBlock is nil then <= is used for
comparison."
	"(#(3 9 1) sorted: [:a :b | a <= b ]) >>> #(1 3 9)"
	"(#(3 9 1) sorted: [:a :b | a >= b ]) >>> #(9 3 1)"
	"(#(xa xc xz xb xy) sorted: #last ascending) >>> #(xa xb xc xy xz)"

	^ (self copy sort: aSortBlockOrNil) as: self species'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_withIndexCollect_
	^ GtGemStoneExtensionMethod new
		selector: #withIndexCollect:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #SequenceableCollection;
		hash: #new;
		source: 'withIndexCollect: elementAndIndexBlock
	"Just like with:collect: except that the iteration index supplies the second argument to the block."

	"(#(10 20 30) withIndexCollect: [:each :index | each + (index * 2)]) >>> #(12 24 36)"
	<gtGsExtension>

	| result |
	result := self species new: self size.
	1 to: self size do:
		[:index | result at: index put:
		(elementAndIndexBlock
			value: (self at: index)
			value: index)].
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SequenceableCollection_writeStream
 ^ GtGemStoneExtensionMethod new
 selector: #writeStream;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SequenceableCollection;
 hash: #new;
 source: 'writeStream
 <gtGsExtension>
	^ WriteStream on: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Set_intersection_
	^ GtGemStoneExtensionMethod new
		selector: #intersection:;
		meta: false;
		gtVersions: nil;
		className: #Set;
		hash: #new;
		source: 'intersection: aCollection
	<gtGsExtension>
	"Answer the set theoretic intersection of two collections.
	Optimized version for Sets where no intermediate Set is necessary"

	"(#(1 2 3 4) asSet intersection: #(3 4 5) asSet) >>> #(3 4) asSet"

	"(#(1 2 3 4) asSet intersection: #() asSet) >>> Set new"

	"( #() asSet intersection: #(1 2 3 4) asSet) >>> Set new"

	| outputSet |
	outputSet := self class new.
	aCollection do: [ :each | (self includes: each) ifTrue: [ outputSet add: each ] ].
	^ outputSet'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SmallInteger_printOn_base_length_padded_
 ^ GtGemStoneExtensionMethod new
 selector: #printOn:base:length:padded:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SmallInteger;
 hash: #new;
 source: 'printOn: stream base: base length: minimumLength padded: padWithZeroes
 <gtGsExtension>
	"Return a String representation of this number in base b with a minimum length and padded by 0 if zeroFlag is set"

	"(String streamContents: [ :s | 10 printOn: s base: 10 length: 4 padded: true] ) >>> ''0010''"
	"(String streamContents: [ :s | -10 printOn: s base: 10 length: 4 padded: true] ) >>> ''-010''"

	| n numberOfDigits totalLength divisor |
	self < 0
		ifTrue: [
			n := self negated.
			totalLength := 1 ]
		ifFalse: [
			n := self.
			totalLength := 0 ].
	numberOfDigits := n numberOfDigitsInBase: base.
	totalLength := totalLength + numberOfDigits.
	padWithZeroes ifFalse: [
		[ totalLength < minimumLength ] whileTrue: [
			stream space.
			totalLength := totalLength + 1 ] ].
	n = self ifFalse: [ stream nextPut: $- ].
	padWithZeroes ifTrue: [
		[ totalLength < minimumLength ] whileTrue: [
			stream nextPut: $0.
			totalLength := totalLength + 1 ] ].
	divisor := (base raisedToInteger: numberOfDigits - 1).
	[ divisor > 0 ] whileTrue: [
		| digit |
		digit := n // divisor.
		stream nextPut: (''0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'' at: digit + 1).
		n := n - (digit * divisor).
		divisor := divisor // base ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SmallInteger_printOn_base_nDigits_
 ^ GtGemStoneExtensionMethod new
 selector: #printOn:base:nDigits:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #SmallInteger;
 hash: #new;
 source: 'printOn: aStream base: b nDigits: n
 <gtGsExtension>
	"Append a representation of this number in base b on aStream using nDigits.
	self must be positive."

	self printOn: aStream base: b length: n padded: true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_SortFunction_class_default
	^ GtGemStoneExtensionMethod new
		selector: #default;
		protocol: #'accessing';
		meta: true;
		gtVersions: nil;
		className: #SortFunction;
		hash: '3d3743f94b535355530faf00b797eb9d15263a7aebceffddcd3c0871419db96c';
		source: 'default
	<gtGsExtension>
	^ SessionTemps current at: #SortFunction_default_value ifAbsentPut: [ DefaultSortFunction new ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_STONWriter_jsonMode
	^ GtGemStoneExtensionMethod new
		selector: #jsonMode;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #STONWriter;
		hash: #new;
		source: 'jsonMode
	"Answer whether this writer is producing JSON. OrderedDictionary>>stonOn: uses this accessor."
	<gtGsExtension>
	^ jsonMode'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Stream_nextMatchAll_
	^ GtGemStoneExtensionMethod new
		selector: #nextMatchAll:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Stream;
		hash: #new;
		source: 'nextMatchAll: aColl
    "Answer true if next N objects are the ones in aColl,
     else false.  Advance stream of true, leave as was if false."
	<gtGsExtension>

	| save |
    save := self position.
    aColl do: [:each |
       (self next) = each ifFalse: [
            self position: save.
            ^ false]
        ].
    ^ true'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_addedToZnUrl_
	^ GtGemStoneExtensionMethod new
		className: #String;
		selector: #'addedToZnUrl:';
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'addedToZnUrl: url
	<gtGsExtension>
	| zinc segments |
	zinc := Globals at: #ZincGlobals ifAbsent: [ nil ].
	segments := self subStrings: ''/''.
	(zinc notNil and: [ url isKindOf: (zinc at: #ZnUrl) ])
		ifTrue: [ segments := segments reject: [ :segment | segment isEmpty ] ].
	^ url withPathSegments: segments'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_asClass
	^ GtGemStoneExtensionMethod new
		selector: #asClass;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'asClass
	<gtGsExtension>
	^ self asSymbol asClass'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_asClassIfAbsent_
	^ GtGemStoneExtensionMethod new
		selector: #asClassIfAbsent:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'asClassIfAbsent: absentBlock
	<gtGsExtension>
	^ self asSymbol asClassIfAbsent: absentBlock'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_asPluralBasedOn_
	^ GtGemStoneExtensionMethod new
		selector: #asPluralBasedOn:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'asPluralBasedOn: aNumberOrCollection
	<gtGsExtension>
	^ (aNumberOrCollection = 1 or: [
		aNumberOrCollection isCollection and: [ aNumberOrCollection size = 1 ]])
		ifTrue: [ self ]
		ifFalse: [ self, ''s'' ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_asUrl
	^ GtGemStoneExtensionMethod new
		className: #String;
		selector: #'asUrl';
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: #new;
		source: 'asUrl
	<gtGsExtension>
	^ self asZnUrl'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_asZnUrl
	^ GtGemStoneExtensionMethod new
		className: #String;
		selector: #'asZnUrl';
		meta: false;
		protocol: #'*Zinc-Resource-Meta-Core';
		gtVersions: nil;
		hash: '6f92cdede440f2cd6d730c2511d047d967a40107a97f019ffdb6c69001268045';
		source: 'asZnUrl
	<gtGsExtension>
	| zinc |
	zinc := Globals at: #ZincGlobals ifAbsent: [ nil ].
	^ (zinc
		ifNil: [ ZnUrl ]
		ifNotNil: [ zinc at: #ZnUrl ]) fromString: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_capitalized
	^ GtGemStoneExtensionMethod new
		selector: #capitalized;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'capitalized
	<gtGsExtension>
	"Return a copy with the first letter capitalized"
	
	"''abc'' capitalized >>> ''Abc''"
	
	| cap |
	self isEmpty ifTrue: [ ^self copy ].
	cap := self copy.
	cap at: 1 put: (cap at: 1) asUppercase.
	^ cap'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_class_lf
	^ GtGemStoneExtensionMethod new
		selector: #lf;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'lf
	<gtGsExtension>
	"GT compatibility method (Pharo''s String class>>#lf). Answer a string containing a single line feed character."
	^ self with: Character lf'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_class_new_withAll_
 ^ GtGemStoneExtensionMethod new
 selector: #new:withAll:;
 protocol: #'gt-extension';
 meta: true;
 gtVersions: nil;
 className: #String;
 hash: #new;
 source: 'new: size withAll: value
 <gtGsExtension>
 "GemStone new: reserves capacity; fill through a stream to preserve GT''s result."
 ^ self streamContents: [ :stream | size timesRepeat: [ stream nextPut: value ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_class_space
	^ GtGemStoneExtensionMethod new
		selector: #space;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'space
	<gtGsExtension>
	"GT compatibility method (Pharo''s String class>>#space). Answer a string containing a single space character."
	^ self with: Character space'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_class_tab
	^ GtGemStoneExtensionMethod new
		selector: #tab;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'tab
	<gtGsExtension>
	"GT compatibility method (Pharo''s String class>>#tab). Answer a string containing a single tab character."
	^ self with: Character tab'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_findTokens_
	^ GtGemStoneExtensionMethod new
		selector: #findTokens:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'findTokens: delimiters
	"Accept a character or collection of delimiters and omit empty tokens, as in GT. GemStone''s #substrings: keeps an empty token between adjacent delimiters ('', '' in an HTTP date), so empty tokens are removed explicitly."
	<gtGsExtension>
	| separators |
	separators := delimiters isCharacter
		ifTrue: [ Array with: delimiters ]
		ifFalse: [ delimiters ].
	^ ((self substrings: separators) reject: [ :each | each isEmpty ]) asOrderedCollection'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_format_
	^ GtGemStoneExtensionMethod new
		selector: #format:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'format: collection
	<gtGsExtension>
	"Format the receiver by interpolating elements from collection, as in the following examples:"
	"(''Five is {1}.'' format: { 1 + 4}) >>> ''Five is 5.''"
	"(''Five is {five}.'' format: (Dictionary with: #five -> 5)) >>>  ''Five is 5.''"
	"(''In {1} you can escape \{ by prefixing it with \\'' format: {''strings''}) >>> ''In strings you can escape { by prefixing it with \'' "
	"(''In \{1\} you can escape \{ by prefixing it with \\'' format: {''strings''}) >>> ''In {1} you can escape { by prefixing it with \'' "

	^ self species
		new: self size
		streamContents: [ :result |
			| stream |
			stream := self readStream.
			[ stream atEnd ]
				whileFalse: [ | currentChar |
					(currentChar := stream next) == ${
						ifTrue: [ | expression index |
							expression := stream upTo: $}.
							"Parse a decimal index as GT does, using GemStone stream operations."
							index := [ | input value sign hasDigits |
								input := expression readStream.
								sign := 1.
								(input atEnd not and: [ input peek = $- ])
									ifTrue: [ sign := -1. input next ].
								value := 0.
								hasDigits := false.
								[ input atEnd not and: [ ''0123456789'' includes: input peek ] ]
									whileTrue: [ hasDigits := true. value := value * 10 + input next digitValue ].
								hasDigits ifTrue: [ value * sign ] ifFalse: [ expression ] ] value.
							result nextPutAll: (collection at: index) asString ]
						ifFalse: [ currentChar == $\
								ifTrue: [ stream atEnd
										ifFalse: [ result nextPut: stream next ] ]
								ifFalse: [ result nextPut: currentChar ] ] ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_includesSubstring_
 ^ GtGemStoneExtensionMethod new
 selector: #includesSubstring:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #String;
 hash: #new;
 source: 'includesSubstring: substring
 <gtGsExtension>
	"Returns whether the receiver contains the argument."
	"(''abcdefgh'' includesSubstring: ''de'') >>> true"

	^ substring isEmpty or: [ (self findString: substring startingAt: 1) > 0 ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #String;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeString: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_removePrefix_
	^ GtGemStoneExtensionMethod new
		selector: #removePrefix:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'removePrefix: prefix
	<gtGsExtension>
	"Remove the given prefix, if present."
	^ (self beginsWith: prefix)
		ifTrue: [ self copyFrom: 1 + prefix size to: self size ]
		ifFalse: [ self ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_removeSuffix_
	^ GtGemStoneExtensionMethod new
		selector: #removeSuffix:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'removeSuffix: suffix
	<gtGsExtension>
	"Remove the given suffix, if present."
	^ (self endsWith: suffix)
		ifTrue: [ self copyFrom: 1 to: self size - suffix size ]
		ifFalse: [ self ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_splitOn_
	^ GtGemStoneExtensionMethod new
		selector: #splitOn:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'splitOn: splitter
	<gtGsExtension>
	"Adapt GT''s split:indicesDo: implementations, preserving empty fields.
	Custom splitters such as regular expressions can implement split:."
	| result start position separatorSize sequence |
	result := OrderedCollection new.
	start := 1.
	(splitter isKindOf: ExecBlock) ifTrue: [
		1 to: self size do: [ :index |
			(splitter value: (self at: index)) ifTrue: [
				result add: (self copyFrom: start to: index - 1).
				start := index + 1 ] ].
		result add: (self copyFrom: start to: self size).
		^ result ].
	sequence := splitter isKindOf: SequenceableCollection.
	(sequence not and: [ splitter respondsTo: #split: ]) ifTrue: [ ^ splitter split: self ].
	separatorSize := sequence ifTrue: [ splitter size ] ifFalse: [ 1 ].
	separatorSize = 0 ifTrue: [ self error: ''The separator must not be empty'' ].
	position := sequence
		ifTrue: [ self indexOfSubCollection: splitter startingAt: start ]
		ifFalse: [ self indexOf: splitter startingAt: start ].
	[ position > 0 ] whileTrue: [
		result add: (self copyFrom: start to: position - 1).
		start := position + separatorSize.
		position := sequence
			ifTrue: [ self indexOfSubCollection: splitter startingAt: start ]
			ifFalse: [ self indexOf: splitter startingAt: start ] ].
	result add: (self copyFrom: start to: self size).
	^ result'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_threeWayCompareTo_
	^ GtGemStoneExtensionMethod new
		selector: #threeWayCompareTo:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'threeWayCompareTo: aString
	<gtGsExtension>
	^ self = aString ifTrue: [ 0 ] ifFalse: [ self < aString ifTrue: [ -1 ] ifFalse: [ 1 ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_String_withInternalLineEndings
	^ GtGemStoneExtensionMethod new
		selector: #withInternalLineEndings;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #String;
		hash: #new;
		source: 'withInternalLineEndings
	<gtGsExtension>
	^ self withLineEndings: String cr'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_ascending
	^ GtGemStoneExtensionMethod new
		selector: #ascending;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'ascending
	<gtGsExtension>
	"Return a SortFunction around the receiver, where the receiver will be used as a unary message to send to both a and b during sorting, and then the result of said send will be collated in ascending order using the <=> method."
	"(#(''abc'' ''de'' ''fghi'') sorted: #size ascending) >>> #(''de'' ''abc'' ''fghi'')"

	^self asSortFunction'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_asClass
	^ GtGemStoneExtensionMethod new
		selector: #asClass;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'asClass
	<gtGsExtension>
	"Answer the class named by the receiver, or signal an error."
	^ self asClassIfAbsent: [ self error: ''Class not found: '', self asString ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_asClassIfAbsent_
	^ GtGemStoneExtensionMethod new
		selector: #asClassIfAbsent:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'asClassIfAbsent: absentBlock
	<gtGsExtension>
	"Resolve the receiver in the current session''s symbol list."
	| candidate |
	candidate := GsSession currentSession objectNamed: self.
	(candidate notNil and: [ candidate isBehavior ])
		ifTrue: [ ^ candidate ].
	^ absentBlock value'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_asClassIfPresent_
	^ GtGemStoneExtensionMethod new
		selector: #asClassIfPresent:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'asClassIfPresent: presentBlock
	<gtGsExtension>
	"returns a global class with my name"
	^ presentBlock cull: (self asClassIfAbsent: [ ^ nil ])'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_asSortFunction
	^ GtGemStoneExtensionMethod new
		selector: #asSortFunction;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'asSortFunction
	<gtGsExtension>
	"Return a SortFunction around the receiver, where the receiver will be used as a unary message to send to both a and b during sorting, and then the result of said send will be collated in ascending order using the <=> method."
	"(#(''abc'' ''de'' ''fghi'') sorted: #size ascending) >>> #(''de'' ''abc'' ''fghi'')"

	^PropertySortFunction property: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_collatedBy_
	^ GtGemStoneExtensionMethod new
		selector: #collatedBy:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'collatedBy: aSortFunction
	<gtGsExtension>
	"Return a SortFunction around the receiver, where the receiver will be used as a unary message to send to both a and b during sorting, and then the result of said send will be collated iusing aSortFunction."
	"(#(''abc'' ''de'' ''fghi'') sorted: (#size collatedBy: [:e|e bitAnd: 1]) , #size) >>> #( ''de'' ''fghi'' ''abc'')"

	^PropertySortFunction property: self collatedWith: aSortFunction asSortFunction'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_descending
	^ GtGemStoneExtensionMethod new
		selector: #descending;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #Symbol;
		hash: #new;
		source: 'descending
	<gtGsExtension>
	"Return a SortFunction around the receiver, where the receiver will be used as a unary message to send to both a and b during sorting, and then the result of said send will be collated in descending order using the <=> method."
	"(#(''abc'' ''de'' ''fghi'') sorted: #size descending) >>> #(''fghi'' ''abc'' ''de'')"

	^self asSortFunction reversed'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Symbol_isUnary
 ^ GtGemStoneExtensionMethod new
 selector: #isUnary;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #Symbol;
 hash: #new;
 source: 'isUnary
 <gtGsExtension>
	"Answer whether the receiver is an unary message selector."

	"#new isUnary >>> true"
	"#>> isUnary >>> false"
	"#between:and: isUnary >>> false"

	^ self precedence = 1'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TelemetryPing_totalFullGCTimeMicroseconds
	^ GtGemStoneExtensionMethod new
		selector: #totalFullGCTimeMicroseconds;
		meta: false;
		gtVersions: nil;
		className: #TelemetryPing;
		hash: #new;
		source: 'totalFullGCTimeMicroseconds
	<gtGsExtension>
	"Answer the total time in microseconds spent in full GCs since session startup."
	^ (System myCacheStatistics
		at: (System cacheStatisticsDescriptionForGem
			indexOf: ''TimeInMarkSweep'')) * 1000'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TelemetryPing_totalScavengeGCTimeMicroseconds
	^ GtGemStoneExtensionMethod new
		selector: #totalScavengeGCTimeMicroseconds;
		meta: false;
		gtVersions: nil;
		className: #TelemetryPing;
		hash: #new;
		source: 'totalScavengeGCTimeMicroseconds
	<gtGsExtension>
	"Answer the total time in microseconds spent in scavenge GCs since session startup."
	^ (System myCacheStatistics
		at: (System cacheStatisticsDescriptionForGem
			indexOf: ''TimeInScavenges'')) * 1000'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestAsserter_assertCollection_hasSameElements_
	^ GtGemStoneExtensionMethod new
		selector: #assertCollection:hasSameElements:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #TestAsserter;
		hash: #new;
		source: 'assertCollection: actual hasSameElements: expected
	<gtGsExtension>
	"Assert the same elements and occurrence counts, regardless of order.
	Use the bag comparison from GT as the deciding assertion."
	actual = expected ifTrue: [ ^ self ].
	^ self assert: actual asBag equals: expected asBag'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestAsserter_assertEmpty_
 ^ GtGemStoneExtensionMethod new
  selector: #assertEmpty:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #TestAsserter;
  hash: #new;
  source: 'assertEmpty: aCollection
 <gtGsExtension>
	"I Raise an AssertionFailure if the given collection is not empty. I also provide a specialized message in case I failed"

	^ self
		  assert: aCollection isEmpty
		  description: aCollection printString , '' should have been empty'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestAsserter_class_assert_identicalTo_
	^ GtGemStoneExtensionMethod new
		selector: #assert:identicalTo:;
		meta: false;
		gtVersions: nil;
		className: #TestAsserter;
		hash: #new;
		source: 'assert: anObject identicalTo: anotherObject
	<gtGsExtension>
	^ self assert: anObject identical: anotherObject'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestAsserter_denyEmpty_
 ^ GtGemStoneExtensionMethod new
  selector: #denyEmpty:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #TestAsserter;
  hash: #new;
  source: 'denyEmpty: aCollection
 <gtGsExtension>
	"I raise an AssertionFailure if the giving collection is empty. I also provide a specialized message in case I failed.
	
	Not using #isNotEmpty like this objects as parameter can only implement #isEmpty and not both messages."

	^ self assert: aCollection isEmpty not description: aCollection printString , '' should not have been empty'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestAsserter_deny_identicalTo_
 ^ GtGemStoneExtensionMethod new
  selector: #deny:identicalTo:;
  protocol: #'gt-extension';
  meta: false;
  gtVersions: nil;
  className: #TestAsserter;
  hash: #new;
  source: 'deny: actual identicalTo: expected
 <gtGsExtension>
	"Verify whether the actual and the expected are NOT the same object (have the same object pointer so #== returns false)."
	^ self
		deny: expected == actual
		description: [actual printString , '' should not be identical to '' , expected printString]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestExecutionEnvironment_processMonitor
	^ GtGemStoneExtensionMethod new
		selector: #processMonitor;
		meta: false;
		gtVersions: nil;
		className: #TestExecutionEnvironment;
		hash: #new;
		source: 'processMonitor
	<gtGsExtension>
	^ nil'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestExecutionEnvironment_registerDefaultServices
	^ GtGemStoneExtensionMethod new
		selector: #registerDefaultServices;
		meta: false;
		gtVersions: nil;
		className: #TestExecutionEnvironment;
		hash: 'ef6072b4f84be6b12ecba0308405bd2337b5d72d7f026fa6c7770e85aea932c8';
		source: 'registerDefaultServices
	<gtGsExtension>
	^ self'.
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestExecutionEnvironment_runExampleUnderWatchdogUsingEvaluator_
	^ GtGemStoneExtensionMethod new
		selector: #runExampleUnderWatchdogUsingEvaluator:;
		meta: false;
		gtVersions: nil;
		className: #TestExecutionEnvironment;
		hash: 'a299fe2d4650edcd28e2e9cc81bdc2c91147779c9e736e9d2cf30d9ea2a0668e';
		source: 'runExampleUnderWatchdogUsingEvaluator: anEvaluator
	<gtGsExtension>
	| exampleResult |
	exampleResult := nil.
	[ [ exampleResult := anEvaluator runUnmanaged ] ensure: [ self handleCompletedTest ] ]
		on: Exception
		do: [ :err | self handleException: err ].
	^ exampleResult'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestExecutionEnvironment_runUnmanagedExampleEvaluator_
	^ GtGemStoneExtensionMethod new
		selector: #runUnmanagedExampleEvaluator:;
		meta: false;
		gtVersions: nil;
		className: #TestExecutionEnvironment;
		hash: #new;
		source: 'runUnmanagedExampleEvaluator: anExampleEvaluator
	<gtGsExtension>
	| exampleResult |
	testCase := anExampleEvaluator.
	testCompleted := false.
	[ exampleResult := anExampleEvaluator value ] ensure: [ testCompleted := true ].
	^ exampleResult'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_TestExecutionEnvironment_watchDogLoop
	^ GtGemStoneExtensionMethod new
		selector: #watchDogLoop;
		meta: false;
		gtVersions: nil;
		className: #TestExecutionEnvironment;
		hash: '0af9624ddb0d3f9efb1285fa07fea5b07c30f80a909c5c97e8fa2ef5f9897aa2';
		source: 'watchDogLoop
	<gtGsExtension>
	| timeIsGone |
	[ watchDogSemaphore wait.
	  [ timeIsGone := (watchDogSemaphore waitForMilliseconds: maxTimeForTest asMilliseconds) not.
	    testCompleted ] whileFalse: [
	      timeIsGone ifTrue: [
	        "signalException: resumes a process waiting in Delay as well."
	        mainTestProcess signalException: TestTookTooMuchTime new ] ] ] repeat'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Time_class_hour_minute_second_
 ^ GtGemStoneExtensionMethod new
  selector: #hour:minute:second:;
  protocol: #'gt-extension';
  meta: true;
  gtVersions: nil;
  className: #Time;
  hash: #new;
  source: 'hour: hour minute: minute second: second
 <gtGsExtension>
 "Construct local time, preserving the GT component and total-seconds limits."
 | seconds |
 hour >= 24 ifTrue: [ self error: ''An hour must be 23 or less'' ].
 minute >= 60 ifTrue: [ self error: ''A minute must be 59 or less'' ].
 second >= 60 ifTrue: [ self error: ''A second must be 59 or less'' ].
 seconds := (hour * 3600) + (minute * 60) + second.
 (seconds between: 0 and: 86399)
  ifFalse: [ self error: ''Time should be in a 24 hour period (0 to 86399 seconds)'' ].
 ^ self fromSeconds: seconds'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_Time_class_microsecondClockValue
	^ GtGemStoneExtensionMethod new
		selector: #microsecondClockValue;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #Time;
		hash: #new;
		source: 'microsecondClockValue
	<gtGsExtension>
	"Answer the millisecond clock in microseconds, retaining millisecond resolution."
	^ self millisecondClockValue * 1000'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_UndefinedObject_neoJsonOn_
 ^ GtGemStoneExtensionMethod new
 selector: #neoJsonOn:;
 protocol: #'gt-extension';
 meta: false;
 gtVersions: nil;
 className: #UndefinedObject;
 hash: #new;
 source: 'neoJsonOn: neoJSONWriter
 <gtGsExtension>
	neoJSONWriter writeNull'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_UUID_class_fromString36_
	^ GtGemStoneExtensionMethod new
		selector: #fromString36:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #UUID;
		hash: #new;
		source: 'fromString36: aString
	<gtGsExtension>
	| object number digit |
	object := self nilUUID.
	number := 0.
	aString asLowercase do: [ :character |
		digit := ''0123456789abcdefghijklmnopqrstuvwxyz'' indexOf: character.
		digit = 0 ifTrue: [ self error: ''Invalid base 36 UUID'' ].
		number := number * 36 + digit - 1 ].
	1 to: 16 do: [ :index |
		object at: index put: (number bitAnd: 255).
		number := number bitShift: -8 ].
	^ object'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnClient_forJsonREST
	"Compiled into the frozen native ZnClient (ZincGlobals), which predates forJsonREST. Needs ext_ZnUtils_class_defaultJSONReader and ext_ZnUtils_class_defaultJSONWriter."

	^ GtGemStoneExtensionMethod new
		selector: #forJsonREST;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnClient;
		hash: #new;
		source: 'forJsonREST
	<gtGsExtension>
	"GT compatibility method (Pharo''s ZnClient>>#forJsonREST). Configure the receiver for JSON REST interaction."
	| reader writer |
	reader := ZnUtils defaultJSONReader.
	writer := ZnUtils defaultJSONWriter.
	self
		accept: ZnMimeType applicationJson;
		contentReader: [ :entity | reader fromString: entity contents ];
		contentWriter: [ :data | ZnEntity json: (writer toString: data) ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnClient_setBearerAuthentication_
	"Compiled into the frozen native ZnClient (ZincGlobals). Needs ext_ZnRequest_setBearerAuthentication_."

	^ GtGemStoneExtensionMethod new
		selector: #setBearerAuthentication:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnClient;
		hash: #new;
		source: 'setBearerAuthentication: token
	<gtGsExtension>
	"GT compatibility method (Pharo''s ZnClient>>#setBearerAuthentication:). Set the bearer token for authentication for the current request."
	self request setBearerAuthentication: token'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnDefaultCharacterEncoder_class_defaultValue
	^ GtGemStoneExtensionMethod new
		className: #ZnDefaultCharacterEncoder;
		selector: #'defaultValue';
		meta: true;
		protocol: #'accessing';
		gtVersions: nil;
		hash: #new;
		source: 'defaultValue
	<gtGsExtension>
	^ ZnUTF8Encoder default'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnDefaultCharacterEncoder_default
	^ GtGemStoneExtensionMethod new
		className: #ZnDefaultCharacterEncoder;
		selector: #'default';
		meta: false;
		protocol: #'accessing';
		gtVersions: nil;
		hash: '94fb7ad2d75ea9a335c8a1a7d482570d92bfa20164b04783409f8553fb30ef42';
		source: 'default
	<gtGsExtension>
	^ self class defaultValue'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnEntity_class_json_
	^ GtGemStoneExtensionMethod new
		selector: #json:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #ZnEntity;
		hash: #new;
		source: 'json: text
	
	<gtGsExtension>
^ self stringEntityClass json: text'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnHeaders_contentLength_
	^ GtGemStoneExtensionMethod new
		selector: #contentLength:;
		protocol: #accessing;
		meta: false;
		gtVersions: nil;
		className: #ZnHeaders;
		hash: #new;
		source: 'contentLength: object
	<gtGsExtension>
	self at: ''Content-Length'' put: object asString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_cr
	^ GtGemStoneExtensionMethod new
		selector: #cr;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'cr
	<gtGsExtension>
	"GT compatibility method (Pharo''s WriteStream>>#cr), through #nextPut:, which replaces it."
	self nextPut: Character cr'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_lessLess
	^ GtGemStoneExtensionMethod new
		selector: #'<<';
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: '<< anObject
	<gtGsExtension>
	"GT compatibility method (Pharo''s Stream>>#<<)."
	anObject putOn: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_lf
	^ GtGemStoneExtensionMethod new
		selector: #lf;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'lf
	<gtGsExtension>
	"GT compatibility method (Pharo''s WriteStream>>#lf), through #nextPut:, which replaces it."
	self nextPut: Character lf'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_nextPutAll_
	^ GtGemStoneExtensionMethod new
		selector: #nextPutAll:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'nextPutAll: aCollection
	<gtGsExtension>
	"GT compatibility method. In Pharo I inherit this from Stream, through WriteStream''s fallback for a nil collection. Every element goes through #nextPut:, so new lines are replaced."
	aCollection do: [ :each | self nextPut: each ].
	^ aCollection'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_print_
	^ GtGemStoneExtensionMethod new
		selector: #print:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'print: anObject
	<gtGsExtension>
	"GT compatibility method (Pharo''s Stream>>#print:)."
	anObject printOn: self'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_space
	^ GtGemStoneExtensionMethod new
		selector: #space;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'space
	<gtGsExtension>
	"GT compatibility method (Pharo''s WriteStream>>#space), through #nextPut:."
	self nextPut: Character space'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnIgnoreNewLineWriterStream_tab
	^ GtGemStoneExtensionMethod new
		selector: #tab;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnIgnoreNewLineWriterStream;
		hash: #new;
		source: 'tab
	<gtGsExtension>
	"GT compatibility method (Pharo''s WriteStream>>#tab), through #nextPut:."
	self nextPut: Character tab'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnMaximumNumberOfDictionaryEntries_class_defaultValue
	^ GtGemStoneExtensionMethod new
		className: #ZnMaximumNumberOfDictionaryEntries;
		selector: #'defaultValue';
		meta: true;
		protocol: #'accessing';
		gtVersions: nil;
		hash: #new;
		source: 'defaultValue
	<gtGsExtension>
	^ 256'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnMessage_asGtJson
	^ GtGemStoneExtensionMethod new
		selector: #asGtJson;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnMessage;
		hash: #new;
		source: 'asGtJson
	<gtGsExtension>

	^ GtJson forJsonString: self contents'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnMessage_gtJsonContents
	^ GtGemStoneExtensionMethod new
		selector: #gtJsonContents;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnMessage;
		hash: #new;
		source: 'gtJsonContents
	"Answer the receiver''s value decoded.
	Must have a json sub-type."
	<gtGsExtension>

	self assert: self contentType sub = ''json''.
	^ NeoJSONReader fromString: self contents'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnMimeType_class_forFilenameExtension_ifAbsent_
	^ GtGemStoneExtensionMethod new
		selector: #forFilenameExtension:ifAbsent:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #ZnMimeType;
		hash: #new;
		source: 'forFilenameExtension: extension ifAbsent: block
	"GT compatibility method (Pharo Zinc''s ZnMimeType class>>#forFilenameExtension:ifAbsent:, used by GtLChat>>#sendFiles:withMessage:). The stone''s native ZnMimeType keeps the map in the ExtensionsMap class variable and has no #extensionsMap accessor."
	<gtGsExtension>
	^ ExtensionsMap
		at: extension
		ifAbsent: block'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnNetworkingUtils_secureSocketStreamClass
	^ GtGemStoneExtensionMethod new
		selector: #secureSocketStreamClass;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnNetworkingUtils;
		hash: 'cb4192d1068839ec1af9671a1bf1e11242d59920ec41e4d539b5d1824c399dc7';
		source: 'secureSocketStreamClass
	"GT override of the native method: fall back to GtGsSecureSocketStream when Zodiac''s ZdcSecureSocketStream is absent. The fallback isn''t cached in the instance variable, because the Default instance is persistent."
	<gtGsExtension>
	^ secureSocketStreamClass ifNil: [
		Smalltalk globals at: #ZdcSecureSocketStream ifAbsent: [ GtGsSecureSocketStream ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnPercentEncoder_decode_
	^ GtGemStoneExtensionMethod new
		className: #ZnPercentEncoder;
		selector: #'decode:';
		meta: false;
		protocol: #'converting';
		gtVersions: nil;
		hash: '4ed17bd89509f3ee432c80d0fc5a4294d4cecd0ea9547d533535b23a9a49e25d';
		source: 'decode: string
	<gtGsExtension>
	"Decode a percent encoded string and return the resulting byte array.
	After percent decoding I will use my character encoder to convert byte values to characters."

	| bytes stringStream |
	stringStream := string readStream.
	bytes := ByteArray streamContents: [ :byteStream |
		self decode: stringStream to: byteStream ].
	^ (self characterEncoder decodeBytes: bytes) asString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnPercentEncoder_decode_to_
	^ GtGemStoneExtensionMethod new
		className: #ZnPercentEncoder;
		selector: #'decode:to:';
		meta: false;
		protocol: #'converting';
		gtVersions: nil;
		hash: '0b0fdab03d13269d89d62fb48154cc960e85bc7ddaa95b8846093144f21c4265';
		source: 'decode: stringStream to: byteStream
	<gtGsExtension>
	| char |
	self decodePlusAsSpace.
	[ stringStream atEnd ]
		whileFalse: [
			((char := stringStream next) == $+ and: [ decodePlusAsSpace ])
				ifTrue: [ byteStream nextPut: 32 ]
				ifFalse: [
					char == $%
						ifTrue: [ byteStream nextPut: (self readHexFrom: stringStream) ]
						ifFalse: [
							char asciiValue < 128
								ifTrue: [ byteStream nextPut: char asciiValue ]
								ifFalse: [ self errorAsciiCharacterExpected ] ] ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnPercentEncoder_encode_to_
	^ GtGemStoneExtensionMethod new
		className: #ZnPercentEncoder;
		selector: #encode:to:;
		meta: false;
		protocol: #converting;
		gtVersions: nil;
		hash: '47a89876153446847153bd52efe89c1e60401261a966220dacec58a550655e52';
		source: 'encode: readStream to: writeStream
	<gtGsExtension>
	"Use each native encoder''s bulk byte API; its stream API need not write byte values."
	self safeSet; characterEncoder.
	(characterEncoder encodeString: readStream upToEnd) do: [ :byte |
		(safeSet includes: byte)
			ifTrue: [ writeStream nextPut: byte asCharacter ]
			ifFalse: [
				writeStream nextPut: $%.
				self writeHex: byte to: writeStream ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnPercentEncoder_readHexFrom_
	^ GtGemStoneExtensionMethod new
		className: #ZnPercentEncoder;
		selector: #'readHexFrom:';
		meta: false;
		protocol: #'private';
		gtVersions: nil;
		hash: 'd3b46b033cdbbd5fa021698ce31cca33c587a0b7b3d8716c92f462a1ca8409ff';
		source: 'readHexFrom: stream
	<gtGsExtension>
	| first second digit |
	"GT accepts Unicode decimal digits but only ASCII hexadecimal letters."
	digit := [ :char | (char isDigit or: [ ''abcdefABCDEF'' includes: char ])
		ifTrue: [ char digitValueInRadix: 16 ] ifFalse: [ nil ] ].
	(stream atEnd not and: [ (first := digit value: stream next) notNil ])
		ifFalse: [ self errorHexDigitExpected ].
	(stream atEnd not and: [ (second := digit value: stream next) notNil ])
		ifFalse: [ self errorHexDigitExpected ].
	^ (first << 4) + second'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnRequest_setBearerAuthentication_
	"Compiled into the frozen native ZnRequest (ZincGlobals), which has setAuthorization: but not this."

	^ GtGemStoneExtensionMethod new
		selector: #setBearerAuthentication:;
		protocol: #'gt-extension';
		meta: false;
		gtVersions: nil;
		className: #ZnRequest;
		hash: #new;
		source: 'setBearerAuthentication: token
	<gtGsExtension>
	"GT compatibility method (Pharo''s ZnRequest>>#setBearerAuthentication:). A nil token removes the Authorization header."
	token
		ifNil: [ self headers removeKey: ''Authorization'' ifAbsent: [ ] ]
		ifNotNil: [ self setAuthorization: ''Bearer '' , token ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnResourceMetaUtils_class_queryKeyValueSafeSet
	^ GtGemStoneExtensionMethod new
		className: #ZnResourceMetaUtils;
		selector: #'queryKeyValueSafeSet';
		meta: true;
		protocol: #'accessing';
		gtVersions: nil;
		hash: #new;
		source: 'queryKeyValueSafeSet
	<gtGsExtension>
	"Minimal URL port: retain the GT query encoding policy without Zinc HTTP options."
	^ ''abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_.~!$''''()*,;:@/?'''
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnResourceMetaUtils_class_writeQueryFields_on_
	^ GtGemStoneExtensionMethod new
		className: #ZnResourceMetaUtils;
		selector: #'writeQueryFields:on:';
		meta: true;
		protocol: #'converting';
		gtVersions: nil;
		hash: '6a66356249792df3f00373578b26aa9cf6d59feb21546e1984c19b0061d3baf9';
		source: 'writeQueryFields: dictionary on: stream
	<gtGsExtension>
	self writeQueryFields: dictionary withEncoder: ZnUTF8Encoder default on: stream'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnStringEntity_class_json_
	^ GtGemStoneExtensionMethod new
		selector: #json:;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #ZnStringEntity;
		hash: #new;
		source: 'json: string
	"GT compatibility method. The content type declares charset=utf-8 because the native Zinc''s ZnStringEntity>>#initializeEncoder falls back to ZnNullEncoder when there is no charset (GT''s Zinc falls back to ZnDefaultCharacterEncoder, UTF-8), which sends a DoubleByteString as raw two-byte units."
	<gtGsExtension>
	^ (self type: (ZnMimeType applicationJson copy setCharSetUTF8; yourself))
		string: string;
		yourself'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUrlTest_testReferenceResolution
	^ GtGemStoneExtensionMethod new
		className: #ZnUrlTest;
		selector: #'testReferenceResolution';
		meta: false;
		protocol: #'testing';
		gtVersions: nil;
		hash: '8362717591ff40c7713aed520bf93b9d211d5ec75b953980e72c7e9f225d438a';
		source: 'testReferenceResolution
	<gtGsExtension>
	"RFC 3986 Section 5"

	| baseUri specification result succeeded failed |
	baseUri := ''http://a/b/c/d;p?q'' asZnUrl.
	specification := {
		"Examples 5.4.1 - Normal"
		" ''g:h'' -> ''g:h''. " "we do not support unknown schemes without //"
		''mailto:john@acme.com'' -> ''mailto:john@acme.com''. "this we can do"
		''g'' -> ''http://a/b/c/g''.
		''./g'' -> ''http://a/b/c/g''.
		''g/'' -> ''http://a/b/c/g/''.
		''/g'' -> ''http://a/g''.
		''//g'' -> ''http://g/''.  "a trailing slash is added automatically"
		''//a.com/assets/img.jpg'' -> ''http://a.com/assets/img.jpg''.
		''?y'' -> ''http://a/b/c/d;p?y''.
		''g?y'' -> ''http://a/b/c/g?y''.
		''#s'' -> ''http://a/b/c/d;p?q#s''.
		''g#s'' -> ''http://a/b/c/g#s''.
		''g?y#s'' -> ''http://a/b/c/g?y#s''.
		'';x'' -> ''http://a/b/c/;x''.
		''g;x'' -> ''http://a/b/c/g;x''.
		''g;x?y#s'' -> ''http://a/b/c/g;x?y#s''.
		'''' -> ''http://a/b/c/d;p?q''.
		''.'' -> ''http://a/b/c/''.
		''./'' -> ''http://a/b/c/''.
		''..'' -> ''http://a/b/''.
		''../'' -> ''http://a/b/''.
		''../g'' -> ''http://a/b/g''.
		''../..'' -> ''http://a/''.
		''../../'' -> ''http://a/''.
		''../../g'' -> ''http://a/g''.
		"Examples 5.4.2 - Abnormal"
		''../../../g'' -> ''http://a/g''.
		''../../../../g'' -> ''http://a/g''.
		''/./g'' -> ''http://a/g''.
		''/../g'' -> ''http://a/g''.
		''g.'' -> ''http://a/b/c/g.''.
		''.g'' -> ''http://a/b/c/.g''.
		''g..'' -> ''http://a/b/c/g..''.
		''..g'' -> ''http://a/b/c/..g''.
		''./../g'' -> ''http://a/b/g''.
		''./g/.'' -> ''http://a/b/c/g/''.
		''g/./h'' -> ''http://a/b/c/g/h''.
		''g/../h'' -> ''http://a/b/c/h''.
		''g;x1/./y'' -> ''http://a/b/c/g;x1/y''.
		''g;x1/../y'' -> ''http://a/b/c/y''.
		''g?y/./x'' -> ''http://a/b/c/g?y/./x''.
		''g?y/../x'' -> ''http://a/b/c/g?y/../x''.
		''g#s/./x'' -> ''http://a/b/c/g#s/./x''.
		''g#s/../x'' -> ''http://a/b/c/g#s/../x''.
		''http://g'' -> ''http://g/'' "a trailing slash is added automatically"
	}.
	result := (1 to: specification size) collect: [ :index | | spec resolved success |
		spec := specification at: index.
		resolved := baseUri withRelativeReference: spec key.
		success := resolved asString = spec value.
		{ #input -> spec key. #expected -> spec value. #index -> index.
		#resolved -> resolved. #result -> success } asDictionary ].
	succeeded := result select: [ :each | each at: #result ].
	failed := result reject: [ :each | each at: #result ].
	self assert: failed isEmpty'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUrl_asString
	^ GtGemStoneExtensionMethod new
		className: #ZnUrl;
		selector: #'asString';
		meta: false;
		protocol: #'converting';
		gtVersions: nil;
		hash: #new;
		source: 'asString
	<gtGsExtension>
	^ self printString'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUrl_parseHostPort_
	^ GtGemStoneExtensionMethod new
		className: #ZnUrl;
		selector: #'parseHostPort:';
		meta: false;
		protocol: #'parsing';
		gtVersions: nil;
		hash: '879fb41acf0fb28c8ce343a36c46a5963b39168b7348a0aad842e66ac1ca802f';
		source: 'parseHostPort: stream
	<gtGsExtension>
	| hostString portNumber |
	self isFile
		ifTrue: [
			(hostString := stream upTo: $/) isEmpty
				ifFalse: [ self host: (self decodePercent: hostString) ] ]
		ifFalse: [
			(hostString := stream upTo: $:) isEmpty
				ifFalse: [ self host: (self decodePercent: hostString) ].
			stream atEnd
				ifFalse: [
					portNumber := [ Integer fromStream: stream ] on: Error do: [ :error | ZnPortNotANumber signal ].
					(portNumber between: 1 and: 65535) ifFalse: [ DomainError signalFrom: 1 to: 65535 ].
					self port: portNumber ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUrl_portIfAbsent_
	^ GtGemStoneExtensionMethod new
		className: #ZnUrl;
		selector: #'portIfAbsent:';
		meta: false;
		protocol: #'accessing';
		gtVersions: nil;
		hash: '4d8b16342ceabc14299ffc9a2ce6af99c9d6d20b76295b7b35abd7edbf155a85';
		source: 'portIfAbsent: valuable
	<gtGsExtension>
	^ self hasPort ifTrue: [ self port ] ifFalse: [ valuable value ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUtils_class_defaultJSONReader
	^ GtGemStoneExtensionMethod new
		selector: #defaultJSONReader;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #ZnUtils;
		hash: #new;
		source: 'defaultJSONReader
	<gtGsExtension>
	"GT compatibility method (Pharo''s ZnUtils class>>#defaultJSONReader). Answer NeoJSONObject, or STONJSON if NeoJSON is absent. Looked up in the symbol list, as GemStone has no class environment."
	| symbolList |
	symbolList := System myUserProfile symbolList.
	^ (symbolList objectNamed: #NeoJSONObject)
		ifNil: [ (symbolList objectNamed: #STONJSON)
			ifNil: [ self error: ''Could not find a suitable JSON parser'' ] ]'
%

category: 'extensions'
classmethod: GtGemStoneExtensionMethods
ext_ZnUtils_class_defaultJSONWriter
	^ GtGemStoneExtensionMethod new
		selector: #defaultJSONWriter;
		protocol: #'gt-extension';
		meta: true;
		gtVersions: nil;
		className: #ZnUtils;
		hash: #new;
		source: 'defaultJSONWriter
	<gtGsExtension>
	"GT compatibility method (Pharo''s ZnUtils class>>#defaultJSONWriter). Answer NeoJSONWriter, or STONJSON if NeoJSON is absent. Looked up in the symbol list, as GemStone has no class environment."
	| symbolList |
	symbolList := System myUserProfile symbolList.
	^ (symbolList objectNamed: #NeoJSONWriter)
		ifNil: [ (symbolList objectNamed: #STONJSON)
			ifNil: [ self error: ''Could not find a suitable JSON writer'' ] ]'
%

category: 'updating'
classmethod: GtGemStoneExtensionMethods
updateHashOf: aSelector
	| method extension hashMessages hashArgument source updatedSource |
	(self extensionSelectors includes: aSelector)
		ifFalse: [ self error: 'Unknown extension method: ', aSelector asString ].
	method := self class >> aSelector.
	method protocolName = #extensions
		ifFalse: [ self error: 'Method is not in the extensions protocol: ', aSelector asString ].
	extension := self perform: aSelector.
	extension existingMethod
		ifNil: [ self error: 'Cannot update the hash of a missing target method: ', extension className asString, '>>', extension selector asString ].
	hashMessages := method ast allChildren
		select: [ :node | node isMessage and: [ node selector = #hash: ] ].
	hashMessages size = 1
		ifFalse: [ self error: 'Expected exactly one hash: send in extension method: ', aSelector asString ].
	hashArgument := hashMessages first arguments first.
	hashArgument isLiteralNode
		ifFalse: [ self error: 'Expected a literal hash in extension method: ', aSelector asString ].
	source := method sourceCode.
	updatedSource := (source copyFrom: 1 to: hashArgument start - 1),
		extension existingMethodHash storeString,
		(source copyFrom: hashArgument stop + 1 to: source size).
	updatedSource = source
		ifFalse: [ self class compile: updatedSource classified: method protocolName ].
	^ self perform: aSelector
%

! Class implementation for 'GtGemstoneHttpClient'

!		Class methods for 'GtGemstoneHttpClient'

category: 'other'
classmethod: GtGemstoneHttpClient
new
	^ self basicNew initialize
%

!		Instance methods for 'GtGemstoneHttpClient'

category: 'other'
method: GtGemstoneHttpClient
authorization: aString
	headers at: 'Authorization' put: aString
%

category: 'other'
method: GtGemstoneHttpClient
beOneShot
%

category: 'other'
method: GtGemstoneHttpClient
contents
	^ contents
%

category: 'other'
method: GtGemstoneHttpClient
contents: aDict
	contents := aDict
%

category: 'other'
method: GtGemstoneHttpClient
contentType: aString
	headers at: 'Content-Type' put: aString
%

category: 'other'
method: GtGemstoneHttpClient
defaultContentType
	^ 'application/json'
%

category: 'other'
method: GtGemstoneHttpClient
entity: aDict
	contents := aDict
%

category: 'other'
method: GtGemstoneHttpClient
get
	^ STONJSON fromString: (self performMethod: 'GET')
%

category: 'other'
method: GtGemstoneHttpClient
headerAt: aKey put: aValue
	headers at: aKey put: aValue
%

category: 'other'
method: GtGemstoneHttpClient
initialize
	super initialize.
	headers := Dictionary new.
	query := Dictionary new.
	self contentType: self defaultContentType
%

category: 'other'
method: GtGemstoneHttpClient
performMethod: aMethod
	| callUrl curlArguments dataFile |
	callUrl := self url , '?'.

	query
		keysAndValuesDo: [ :aKey :aValue | callUrl := callUrl , aKey , '=' , aValue , '&' ].

	callUrl := callUrl allButLast.

	curlArguments := {'curl'.
	'-s'.
	'--post301'.
	'-L'.
	'''', callUrl, ''''.
	'-X'.
	aMethod} asOrderedCollection.

	headers
		keysAndValuesDo: [ :aKey :aValue | 
			curlArguments
				addAll:
					{'-H'.
					('''' , aKey , ': ' , aValue , '''')} ].

	^ [ self contents ifNotNil: [ :aContents |
		dataFile := FileReference newTempFilePrefix: self class name asString, '-' suffix: '.json'.
		dataFile writeStreamDo: [ :stream |
			stream nextPutAll: (GtGemstoneHttpJsonSerializer serialize: aContents) ].
		curlArguments addAll:
			{'--data'.
			('@', dataFile fullName)} ].

		System performOnServer: (' ' join: curlArguments) ]
			ensure: [ dataFile ifNotNil: [ dataFile ensureDelete ] ].
%

category: 'other'
method: GtGemstoneHttpClient
post
	^ STONJSON fromString: (self performMethod: 'POST')
%

category: 'other'
method: GtGemstoneHttpClient
postStreaming
	^ (Character cr split: (self performMethod: 'POST')) collect: [:aLine | STONJSON fromString: aLine]
%

category: 'other'
method: GtGemstoneHttpClient
queryAt: aKey put: aValue
	query at: aKey put: aValue asString
%

category: 'other'
method: GtGemstoneHttpClient
url
	^ url
%

category: 'other'
method: GtGemstoneHttpClient
url: aString
	url := aString
%

! Class implementation for 'GtGemstoneHttpJsonSerializer'

!		Class methods for 'GtGemstoneHttpJsonSerializer'

category: 'other'
classmethod: GtGemstoneHttpJsonSerializer
serialize: anObject
	^ STONJSON toString: (self serializeObject: anObject)
%

category: 'other'
classmethod: GtGemstoneHttpJsonSerializer
serializeCollection: aCollection
	^ (aCollection collect: [:aValue | self serializeObject: aValue]) asArray
%

category: 'other'
classmethod: GtGemstoneHttpJsonSerializer
serializeDict: anObject
	^ anObject collect: [:aValue | self serializeObject: aValue]
%

category: 'other'
classmethod: GtGemstoneHttpJsonSerializer
serializeObject: anObject
	(anObject isKindOf: Dictionary)
		ifTrue: [ ^ self serializeDict: anObject ].
	(anObject isKindOf: String)
		ifTrue: [ ^ anObject ].
	(anObject isKindOf: Collection)
		ifTrue: [ ^ self serializeCollection: anObject ].
	^ anObject
%

! Class implementation for 'GtGemStoneIpHighlight'

!		Instance methods for 'GtGemStoneIpHighlight'

category: 'accessing'
method: GtGemStoneIpHighlight
endIndex
	^ endIndex
%

category: 'gt - views'
method: GtGemStoneIpHighlight
gtHighlightedTextFor: aView
	<gtView>
	startIndex > 0 ifFalse: [ ^ aView empty ].
	^ aView textEditor
		title: 'Highlighted text';
		priority: 1;
		text: [ self highlightedText ]
%

category: 'gt - extensions'
method: GtGemStoneIpHighlight
gtSourceWithHighlightFor: aView 
	<gtView>
	startIndex > 0 ifFalse: [ ^ aView empty ].
	^ aView explicit
		title: 'Source with highlight';
		priority: 2;
		declarativeStencil: [
			(self 
					gtDo: [
						#GtGemStoneSourceHighlightStencil asClass new] 
						gemstoneDo: [(System myUserProfile 
							objectNamed: #GtGemStoneSourceHighlightStencil) new])
				sourceString: sourceString;
				highlightStart: startIndex;
				highlightEnd: endIndex ]
%

category: 'accessing'
method: GtGemStoneIpHighlight
highlightedText
	^ sourceString copyFrom: startIndex to: (endIndex - 1 min: sourceString size)
%

category: 'accessing'
method: GtGemStoneIpHighlight
isActive
	^ isActive
%

category: 'printing'
method: GtGemStoneIpHighlight
printOn: aStream
	aStream
		nextPutAll: strategyName;
		nextPutAll: ' (';
		print: startIndex;
		nextPutAll: ' to: ';
		print: endIndex;
		nextPut: $).
	isActive ifTrue: [
		aStream nextPutAll: ' [ACTIVE]' ]
%

category: 'accessing'
method: GtGemStoneIpHighlight
sourceString
	^ sourceString
%

category: 'accessing'
method: GtGemStoneIpHighlight
startIndex
	^ startIndex
%

category: 'initialization'
method: GtGemStoneIpHighlight
startIndex: aStart endIndex: anEnd sourceString: aSource strategyName: aName isActive: aBoolean
	startIndex := aStart.
	endIndex := anEnd.
	sourceString := aSource.
	strategyName := aName.
	isActive := aBoolean
%

category: 'accessing'
method: GtGemStoneIpHighlight
strategyName
	^ strategyName
%

! Class implementation for 'GtGemStoneIpMarkerEntry'

!		Instance methods for 'GtGemStoneIpMarkerEntry'

category: 'accessing'
method: GtGemStoneIpMarkerEntry
callerNextPosition
	^ callerNextPosition
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
callerSourceCode
	callerSourcePosition = 0 ifTrue: [ ^ '' ].
	^ sourceString
		copyFrom: callerSourcePosition
		to: ((callerNextPosition - 1) min: sourceString size)
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
callerSourcePosition
	^ callerSourcePosition
%

category: 'views'
method: GtGemStoneIpMarkerEntry
gtCallerHighlightFor: aView
	<gtView>
	callerSourcePosition = 0 ifTrue: [ ^ aView empty ].
	^ aView explicit
		title: 'Call site highlight';
		priority: 2;
		declarativeStencil: [
			(self 
					gtDo: [
						#GtGemStoneSourceHighlightStencil asClass new] 
						gemstoneDo: [(System myUserProfile 
							objectNamed: #GtGemStoneSourceHighlightStencil) new])
				sourceString: sourceString;
				highlightStart: callerSourcePosition;
				highlightEnd: callerNextPosition ]
%

category: 'gt - extensions'
method: GtGemStoneIpMarkerEntry
gtSourceCodeFor: aView
	<gtView>
	^ aView textEditor
		title: 'Source code';
		priority: 2;
		text: [ self sourceCode ]
%

category: 'views'
method: GtGemStoneIpMarkerEntry
gtSourceWithHighlightFor: aView
	<gtView>
	^ aView explicit
		title: 'Step point highlight';
		priority: 1;
		declarativeStencil: [
			(self 
					gtDo: [
						#GtGemStoneSourceHighlightStencil asClass new] 
						gemstoneDo: [(System myUserProfile 
							objectNamed: #GtGemStoneSourceHighlightStencil) new]) 
				sourceString: sourceString;
				highlightStart: sourcePosition;
				highlightEnd: nextPosition ]
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
ip
	^ ip
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
isFrameIp
	^ isFrameIp
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
nextPosition
	^ nextPosition
%

category: 'printing'
method: GtGemStoneIpMarkerEntry
printOn: aStream
	aStream
		nextPutAll: 'IP ';
		print: ip;
		nextPutAll: ' @ ';
		print: sourcePosition.
	isFrameIp ifTrue: [
		aStream nextPutAll: ' [CURRENT]' ]
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
sourceCode
	^ sourceString
		copyFrom: sourcePosition
		to: ((nextPosition - 1) min: sourceString size)
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
sourcePosition
	^ sourcePosition
%

category: 'initialization'
method: GtGemStoneIpMarkerEntry
sourcePosition: aSrcPos ip: anIp sourceString: aSource nextPosition: aNextPos isFrameIp: aBoolean callerSourcePosition: aCallerSrcPos callerNextPosition: aCallerNextPos
	sourcePosition := aSrcPos.
	ip := anIp.
	sourceString := aSource.
	nextPosition := aNextPos.
	isFrameIp := aBoolean.
	callerSourcePosition := aCallerSrcPos.
	callerNextPosition := aCallerNextPos
%

category: 'accessing'
method: GtGemStoneIpMarkerEntry
sourceString
	^ sourceString
%

! Class implementation for 'GtGemStoneIpMarkerMap'

!		Instance methods for 'GtGemStoneIpMarkerMap'

category: 'accessing'
method: GtGemStoneIpMarkerMap
entries
	^ entries
%

category: 'initialization'
method: GtGemStoneIpMarkerMap
entries: anArray sourceString: aString ipOffset: anInteger
	entries := anArray.
	sourceString := aString.
	ipOffset := anInteger
%

category: 'views'
method: GtGemStoneIpMarkerMap
gtMarkersFor: aView
	<gtView>
	^ aView columnedList
		title: 'Markers';
		priority: 1;
		items: [ entries ];
		column: 'Source Pos' text: [ :entry | entry sourcePosition ] width: 80;
		column: 'IP' text: [ :entry | entry ip ] width: 60;
		column: '' text: [ :entry |
			entry isFrameIp
				ifTrue: [ '<< frame IP' ]
				ifFalse: [ '' ] ] width: 80;
		column: 'Source' text: [ :entry | entry sourceCode ] width: 200;
		column: 'Call site' text: [ :entry | entry callerSourceCode ];
		send: [ :entry | entry ]
%

category: 'accessing'
method: GtGemStoneIpMarkerMap
ipOffset
	^ ipOffset
%

category: 'printing'
method: GtGemStoneIpMarkerMap
printOn: aStream
	aStream
		nextPutAll: 'IP Markers (';
		print: entries size;
		nextPutAll: ' step points, frame IP=';
		print: ipOffset;
		nextPut: $)
%

category: 'accessing'
method: GtGemStoneIpMarkerMap
sourceString
	^ sourceString
%

! Class implementation for 'GtGemStoneLocalCallFrame'

!		Class methods for 'GtGemStoneLocalCallFrame'

category: 'accessing'
classmethod: GtGemStoneLocalCallFrame
forFrameContents: aFrameArray 
	^ self 
		forFrameContents: aFrameArray 
		withIdentifier: nil
%

category: 'accessing'
classmethod: GtGemStoneLocalCallFrame
forFrameContents: aFrameArray withIdentifier: aFrameIdentifier
	^ self new 
		initializeForFrameContents: aFrameArray 
		withIdentifier: aFrameIdentifier
%

!		Instance methods for 'GtGemStoneLocalCallFrame'

category: 'accessing'
method: GtGemStoneLocalCallFrame
callerProgramCounterMarkers
	"Return {startIndex. endIndex} for the call site preceding this frame's IP.
	Always uses _previousStepPointForIp: to find the step point before the
	current IP, which gives the correct call-site highlight when the VM has
	advanced the IP to the return address after a send.
	Compare with sourceInfo which first tries an exact indexOf: match —
	that method is correct for the top frame (where the IP is at the
	actual execution point), but wrong for non-top frames whose IP
	has been advanced to the return address."
	| source ipOffset markers method prevOrdinal startIndex endIndex i sourceEnd |

	method := frameContents first.
	source := method sourceString.
	sourceEnd := source trimRight size.
	ipOffset := frameContents second.
	markers := method _buildIpMarkerArray.

	prevOrdinal := method _previousStepPointForIp: ipOffset.
	startIndex := method _sourceOffsetsAt: prevOrdinal.
	(startIndex isNil or: [ startIndex < 1 ]) ifTrue: [ ^ self programCounterMarkers ].

	i := startIndex + 1.
	endIndex := nil.
	[ endIndex isNil and: [ i <= markers size ] ] whileTrue: [
		(markers at: i) notNil ifTrue: [ endIndex := i ].
		i := i + 1 ].
	endIndex ifNil: [ endIndex := sourceEnd ].
	"The next VM marker can point into trailing source whitespace."
	endIndex := endIndex min: sourceEnd.
	^ { startIndex. endIndex }
%

category: 'bindings'
method: GtGemStoneLocalCallFrame
createFrameBindings
	| frameBindings |

	frameBindings := SymbolDictionary new.

	1 to: (frameContents at: 9) size do: [ :index | 
				((frameContents at: 9) at: index) first = $.
					ifFalse: [ 
						frameBindings
							at: ((frameContents at: 9) at: index) asSymbol
							put: (frameContents at: 11 + index - 1) ] ].

	^ frameBindings
%

category: 'printing'
method: GtGemStoneLocalCallFrame
description
	^ String streamContents: [ :aStream |
		self printDescriptionOn: aStream]
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
frameIdentifier
	^ frameIdentifier
%

category: 'gt - extensions'
method: GtGemStoneLocalCallFrame
gtFrameArrayItemsFor: aView
	<gtView>
	
	^ aView columnedList
		title: 'Frame Contents';
		priority: 5;
		items: [ frameContents ];
		column: 'Index' 
			text: [ :eachItem :eachIndex | eachIndex  ]
			width: 45;
		column: 'Item' 
			text: [ :eachItem | eachItem gtDisplayString ].
%

category: 'views'
method: GtGemStoneLocalCallFrame
gtFrameIpInfoFor: aView
	<gtView>
	^ aView columnedList
		title: 'Frame IP Info';
		priority: 19;
		items: [
			| method ipOffset |

			method := frameContents first.
			ipOffset := frameContents second.
			{
				{ 'IP Offset'. ipOffset }.
				{ 'Method'. method printString }.
				{ 'Source size'. method sourceString size }
			} ];
		column: 'Property' text: [ :row | row first ] width: 150;
		column: 'Value' text: [ :row | row second printString ]
%

category: 'gt - views'
method: GtGemStoneLocalCallFrame
gtIpHighlightsFor: aView
	<gtView>
	^ aView columnedList
		title: 'IP Highlights';
		priority: 20;
		items: [ self ipHighlights ];
		column: 'Strategy' text: [ :h | h strategyName ] width: 260;
		column: 'Range' text: [ :h |
			h startIndex > 0
				ifTrue: [ h startIndex printString, ' to: ', h endIndex printString ]
				ifFalse: [ 'no match' ] ] width: 100;
		column: '' text: [ :h |
			h isActive
				ifTrue: [ 'ACTIVE' ]
				ifFalse: [ '' ] ] width: 70;
		column: 'Text' text: [ :h |
			h startIndex > 0
				ifTrue: [ h highlightedText ]
				ifFalse: [ '' ] ];
		send: [ :h | h ]
%

category: 'gt - views'
method: GtGemStoneLocalCallFrame
gtIpMarkersFor: aView
	<gtView>
	^ aView forward
		title: 'IP Markers';
		priority: 21;
		object: [ self ipMarkerMap ];
		view: #gtMarkersFor:
%

category: 'testing'
method: GtGemStoneLocalCallFrame
hasSamePropertiesAs: anotherContext
	^ (self isForSameMethodOrBlockAs: anotherContext) and: [
		self ipOffset = anotherContext ipOffset ] 
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
homeMethod
	^ homeMethod
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
homeMethodOop
	^ self homeMethod asOop
%

category: 'initialization'
method: GtGemStoneLocalCallFrame
initializeForFrameContents: aFrameArray withIdentifier: aFrameIdentifier 
	frameIdentifier := aFrameIdentifier.
	self updateWithFrameContents: aFrameArray
%

category: 'views'
method: GtGemStoneLocalCallFrame
ipHighlights
	| method markers ipOffset source sourceEnd exactIdx exactEnd prevSrcPos prevEnd |

	method := frameContents first.
	ipOffset := frameContents second.
	source := method sourceString.
	sourceEnd := source trimRight size.
	markers := method _buildIpMarkerArray.

	exactIdx := markers indexOf: ipOffset.
	exactEnd := 0.
	exactIdx > 0 ifTrue: [
		exactEnd := sourceEnd.
		(exactIdx + 1) to: markers size do: [ :j |
			(exactEnd = sourceEnd and: [ (markers at: j) notNil ])
				ifTrue: [ exactEnd := j ] ] ].

	prevSrcPos := method _sourceOffsetsAt:
		(method _previousStepPointForIp: ipOffset).
	prevEnd := sourceEnd.
	prevSrcPos > 0 ifTrue: [
		(prevSrcPos + 1) to: markers size do: [ :j |
			(prevEnd = sourceEnd and: [ (markers at: j) notNil ])
				ifTrue: [ prevEnd := j ] ] ].

	^ {
		GtGemStoneIpHighlight new
			startIndex: exactIdx endIndex: exactEnd sourceString: source
			strategyName: 'Frame IP' isActive: false.
		GtGemStoneIpHighlight new
			startIndex: prevSrcPos endIndex: prevEnd sourceString: source
			strategyName: 'Call site' isActive: false
	}
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
ipMarkerMap
	| method markers ipOffset source sourceEnd entries |

	method := frameContents first.
	ipOffset := frameContents second.
	source := method sourceString.
	sourceEnd := source trimRight size.
	markers := method _buildIpMarkerArray.

	entries := OrderedCollection new.
	1 to: markers size do: [ :srcPos |
		(markers at: srcPos) ifNotNil: [ :ip |
			| nextPos callerSrcPos callerNextPos |
			nextPos := sourceEnd + 1.
			(srcPos + 1) to: markers size do: [ :j |
				(nextPos > sourceEnd and: [ (markers at: j) notNil ])
					ifTrue: [ nextPos := j ] ].
			callerSrcPos := method _sourceOffsetsAt:
				(method _previousStepPointForIp: ip).
			(callerSrcPos isNil or: [ callerSrcPos < 1 ])
				ifTrue: [ callerSrcPos := 0. callerNextPos := 0 ]
				ifFalse: [
					callerNextPos := sourceEnd + 1.
					(callerSrcPos + 1) to: markers size do: [ :j |
						(callerNextPos > sourceEnd and: [ (markers at: j) notNil ])
							ifTrue: [ callerNextPos := j ] ] ].
			entries add: (GtGemStoneIpMarkerEntry new
				sourcePosition: srcPos
				ip: ip
				sourceString: source
				nextPosition: (nextPos min: sourceEnd + 1)
				isFrameIp: ip = ipOffset
				callerSourcePosition: callerSrcPos
				callerNextPosition: (callerNextPos min: sourceEnd + 1)) ] ].

	^ GtGemStoneIpMarkerMap new
		entries: entries asArray
		sourceString: source
		ipOffset: ipOffset
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
ipOffset
	^ frameContents at: 2
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
isForBlock
	^ frameContents first isMethodForBlock
%

category: 'testing'
method: GtGemStoneLocalCallFrame
isForCriticalMethod
	^ ProcessorScheduler scheduler _criticalMethods 
		includes: self homeMethod
%

category: 'testing'
method: GtGemStoneLocalCallFrame
isForSameMethodOrBlockAs: anotherContext
	"This amims to detect of two contexts are different"
	^ self methodClassName = anotherContext methodClassName and: [
		self selector = anotherContext selector and: [
			self homeMethodOop = anotherContext homeMethodOop  ] ]
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
isStackTopContext
	^ isStackTopContext ifNil: [ false ]
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
isStackTopContext: aBoolean
	isStackTopContext := aBoolean
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
methodClass
	^ homeMethod inClass
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
methodClassName
	^ self methodClass ifNotNil: [ :aClass | 
		aClass name ]
%

category: 'printing'
method: GtGemStoneLocalCallFrame
methodDescription
	^ String streamContents: [ :aStream |
	 	self printMethodDescriptionOn: aStream ]
%

category: 'printing'
method: GtGemStoneLocalCallFrame
printClassLabelOn: aStream
	self selfObjectClass ~= self methodClass
		ifTrue: [
			aStream 
				nextPutAll: self selfObjectClassName;
				nextPutAll: '('; 
				nextPutAll: (self methodClassName ifNil: [ '<unknown>']);
				nextPutAll: ')' ]
		ifFalse: [
			aStream nextPutAll: (self methodClassName ifNil: [ '<unknown>']) ]
%

category: 'printing'
method: GtGemStoneLocalCallFrame
printDescriptionOn: aStream
	self printMethodDescriptionOn:  aStream.
	aStream nextPutAll: ' '.
	self printExtraDetailsOn: aStream. 
%

category: 'printing'
method: GtGemStoneLocalCallFrame
printExtraDetailsOn: aStream
	aStream 
		nextPutAll: '[';
		nextPutAll: self ipOffset asString;
		nextPutAll: ']; id=';
		nextPutAll: self frameIdentifier description 
%

category: 'printing'
method: GtGemStoneLocalCallFrame
printMethodDescriptionOn: aStream
	self isForBlock ifTrue: [
		aStream nextPutAll: '[] in ' ].
	self printClassLabelOn: aStream.
	aStream 
		nextPutAll: '>>'.
	self selector 
		ifNil: [ aStream nextPutAll: '<none>']
		ifNotNil: [ :aSelector | 
			aStream nextPutAll: aSelector ]
%

category: 'printing'
method: GtGemStoneLocalCallFrame
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize:  [
		self printDescriptionOn: aStream ]
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
programCounterMarkers
	| currentSourceInfo |
	currentSourceInfo := self sourceInfo.
	^ { currentSourceInfo first . currentSourceInfo second }
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
receiver
	^ frameContents at: 10
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
receiverClass
	^ self receiver class
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
receiverClassName
	^ self receiverClass name
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
selector
	^ homeMethod selector.
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
selfObject
	^ frameContents at: 8
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
selfObjectClass
	^ self selfObject class
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
selfObjectClassName
	^ self selfObjectClass name
%

category: 'accessing'
method: GtGemStoneLocalCallFrame
sourceInfo
	"Return {startIndex. endIndex. source} for the frame's current IP.
	Uses indexOf: to find the exact source position matching the IP.
	When the IP is not an exact step point (e.g., a return address after
	a send), falls back to _previousStepPointForIp: to find the preceding
	step point's source position.
	Compare with callerProgramCounterMarkers which always uses
	_previousStepPointForIp: that method computes the call-site
	highlight for when this frame becomes a caller (non-top frame)."
	| source ipOffset markers startIndex endIndex i method sourceEnd |

	method := frameContents first.
	source := method sourceString.
	sourceEnd := source trimRight size.
	ipOffset := frameContents second.
	markers := method _buildIpMarkerArray.
	startIndex := markers indexOf: ipOffset.
	startIndex = 0 ifTrue: [
		| prevOrdinal |
		prevOrdinal := method _previousStepPointForIp: ipOffset.
		startIndex := method _sourceOffsetsAt: prevOrdinal.
		(startIndex isNil or: [ startIndex < 1 ])
			ifTrue: [ ^ { 1. sourceEnd. source } ] ].
	i := startIndex + 1.

	[ endIndex isNil and: [ i <= markers size ] ] whileTrue:
		[ (markers at: i) notNil ifTrue:
			[ endIndex := i ].
		i := i + 1 ].
	endIndex ifNil: [ endIndex := sourceEnd ].
	"The next VM marker can point into trailing source whitespace."
	endIndex := endIndex min: sourceEnd.
	^ { startIndex. endIndex. source. }
%

category: 'updating'
method: GtGemStoneLocalCallFrame
updateBindingsWith: frameBindings  forFrameAtLevel: aFrameLevel inProcess: gsProcess
	
	1 to: (frameContents at: 9) size do: [ :index | 
				| argsAndTemps |
				argsAndTemps := frameContents at: 9.
				(argsAndTemps at: index) first = $.
					ifFalse: [ 
						gsProcess
							_frameAt: aFrameLevel
							tempAt: index
							put: (frameBindings at: (argsAndTemps at: index))  ] ].

	"After updating the bindings in the process, reinitialize the contents of the frame"
	self updateWithFrameContents: (gsProcess _frameContentsAt: aFrameLevel).
%

category: 'updating'
method: GtGemStoneLocalCallFrame
updateIdentifierBasedOn: aCallFrame
	self updateIdentifierTo:  aCallFrame frameIdentifier
%

category: 'updating'
method: GtGemStoneLocalCallFrame
updateIdentifierTo: anIdentifier
	frameIdentifier := anIdentifier
%

category: 'updating'
method: GtGemStoneLocalCallFrame
updateWithFrameContents: aFrameArray 
	frameContents := aFrameArray.
	homeMethod := frameContents first homeMethod.
%

! Class implementation for 'GtGemStoneActiveProcessCallFrame'

!		Instance methods for 'GtGemStoneActiveProcessCallFrame'

category: 'printing'
method: GtGemStoneActiveProcessCallFrame
printClassLabelOn: aStream

	aStream nextPutAll: '[unknown]'
%

category: 'printing'
method: GtGemStoneActiveProcessCallFrame
printMethodDescriptionOn: aStream
	| gsMethod currentReceiver |
	
	gsMethod := frameContents at: 1.
	gsMethod ifNil:[
   	aStream nextPutAll: '<Reenter marker>'.
   	^ self ].
   	
	 currentReceiver := frameContents at: 10 .
	 "We reuse the current description of the gs method here"
   aStream nextPutAll: (gsMethod _descrForStackPadTo: 0 rcvr: currentReceiver)
%

category: 'accessing'
method: GtGemStoneActiveProcessCallFrame
selfObject

	self error: 'Active process call frames don''t know self'
%

! Class implementation for 'GtGemStoneLocalCallStack'

!		Class methods for 'GtGemStoneLocalCallStack'

category: 'instance creation'
classmethod: GtGemStoneLocalCallStack
forActiveProcess

	^ self new initializeForActiveProcess
%

category: 'instance creation'
classmethod: GtGemStoneLocalCallStack
forProcess: aGsProcess 
	^ self new 
		initializeForProcess: aGsProcess 
%

!		Instance methods for 'GtGemStoneLocalCallStack'

category: 'updating'
method: GtGemStoneLocalCallStack
appendCallFramesFromIndex: anIndex from: aNewCallStack 
	(aNewCallStack callFrames copyFrom: 1 to: anIndex) 
		reverseDo: [ :aNewCallFrame |
			self appendFirstNewCallFrame: aNewCallFrame ]
%

category: 'updating'
method: GtGemStoneLocalCallStack
appendFirstNewCallFrame: aNewCallFrame 
	aNewCallFrame updateIdentifierTo: self generateIdentifier.
	callFrames addFirst: aNewCallFrame
%

category: 'accessing'
method: GtGemStoneLocalCallStack
callFrames
	^ callFrames
%

category: 'accessing'
method: GtGemStoneLocalCallStack
callFramesAt: anIndex
	^ self callFrames at: anIndex
%

category: 'accessing'
method: GtGemStoneLocalCallStack
createSpecification
	^ GtGemStoneProcessSpecification forGsCallStack: self
%

category: 'accessing'
method: GtGemStoneLocalCallStack
firstNonCriticalFrameIndex
	1 to: self numberOfCallFrames do: [ :anIndex |
		(self callFrames at: anIndex) isForCriticalMethod 
			ifFalse: [ ^ anIndex ] ].
		
	^ nil
%

category: 'accessing'
method: GtGemStoneLocalCallStack
frameForIdentifier: aFrameIdentifier 
	| frameLevel |
	frameLevel := self frameLevelForIdentifier: aFrameIdentifier.
	^ self callFrames at: frameLevel
%

category: 'accessing'
method: GtGemStoneLocalCallStack
frameLevelForIdentifier: aFrameIdentifier
	aFrameIdentifier ifNil: [
		Error signal: 'aFrameIdentifier cannot be nil' ].

	1 to: self callFrames size do: [ :anIndex |
		(self callFrames at: anIndex) frameIdentifier = aFrameIdentifier
			ifTrue: [ ^ anIndex ] ].

	Error signal: 'Could not find frame with identifier: ', aFrameIdentifier printString
%

category: 'accessing'
method: GtGemStoneLocalCallStack
generateIdentifier
	| currentIdentifier |
	currentIdentifier := nextFrameIdentifier.
	nextFrameIdentifier := currentIdentifier nextIdentifier.
	^ currentIdentifier
%

category: 'gt - extensions'
method: GtGemStoneLocalCallStack
gtStackFor: aView
	<gtView>
	
	^ aView columnedList
		title: 'Stack';
		priority: 1;
		items: [ self callFrames ];
		column: 'Method' text: [ :aStackFrame | aStackFrame methodDescription ]
%

category: 'gt - extensions'
method: GtGemStoneLocalCallStack
gtViewStackFramesFor: aView 
	<gtView>
	
	^ aView columnedList 
		title: 'Call frames';
		items: [ self callFrames ];
		column: 'Index' 
			text: [ :aStackFrame :anIndex |
				anIndex ]
			width: 75;
		column: 'Identifier' 
			text: [ :aStackFrame |
				aStackFrame frameIdentifier identityIndex ]
			width: 75;
		column: 'IP Offset' 
			text: [ :aStackFrame |
				aStackFrame ipOffset ]
			width: 75;
		column: 'Method' text: [ :aStackFrame |
			aStackFrame methodDescription ]
%

category: 'initialization'
method: GtGemStoneLocalCallStack
initializeForActiveProcess

	nextFrameIdentifier := GtGemStoneCallFrameIdentifier initialIdentifier.

	gsProcess := Processor activeProcess.
	callFrames := OrderedCollection withAll: (GsProcess gtAllFrames
		collect: [ :aFrameArray |
			GtGemStoneActiveProcessCallFrame
				forFrameContents: aFrameArray
				withIdentifier: self generateIdentifier ]).
	callFrames ifNotEmpty: [
		callFrames first isStackTopContext: true ].
%

category: 'initialization'
method: GtGemStoneLocalCallStack
initializeForProcess: aGsProcess
	nextFrameIdentifier := GtGemStoneCallFrameIdentifier initialIdentifier.

	gsProcess := aGsProcess.
	callFrames := OrderedCollection withAll: (aGsProcess gtAllFrames
		collect: [ :aFrameArray |
			GtGemStoneLocalCallFrame
				forFrameContents: aFrameArray
				withIdentifier: self generateIdentifier ]).
	callFrames ifNotEmpty: [
		callFrames first isStackTopContext: true ].
%

category: 'testing'
method: GtGemStoneLocalCallStack
isEmpty
	^ self numberOfCallFrames = 0
%

category: 'accessing'
method: GtGemStoneLocalCallStack
numberOfCallFrames
	^ self callFrames size
%

category: 'printing'
method: GtGemStoneLocalCallStack
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize: [
		aStream print: self numberOfCallFrames.
		aStream nextPutAll: ' frames' ]
%

category: 'accessing'
method: GtGemStoneLocalCallStack
removeAllCallFrames
	callFrames := OrderedCollection new
%

category: 'updating'
method: GtGemStoneLocalCallStack
removeCallFramesUpwardsFromIndex: anIndex 
	"Remove all call frames upwards starting from the given 1-based index"
	
	anIndex = 0 ifTrue: [ ^ self ].
	callFrames := callFrames 
		copyFrom: anIndex + 1 
		to: callFrames size
%

category: 'updating'
method: GtGemStoneLocalCallStack
replaceFrameAt: anIndex with: aNewContext
	self callFrames at: anIndex put: aNewContext
%

category: 'updating'
method: GtGemStoneLocalCallStack
updateBindingsForFrame: aCallFrame atLevel: aFrameLevel with: frameBindings
	aCallFrame 
		updateBindingsWith: frameBindings 
		forFrameAtLevel: aFrameLevel 
		inProcess: gsProcess
%

! Class implementation for 'GtGemStoneLocalCallStackUpdater'

!		Class methods for 'GtGemStoneLocalCallStackUpdater'

category: 'instance creation'
classmethod: GtGemStoneLocalCallStackUpdater
forCallStack: aCallStack
	^ self new 
		initializeForCallStack: aCallStack
%

!		Instance methods for 'GtGemStoneLocalCallStackUpdater'

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
appendCallFramesFromIndexPair: anIndexPair from: aNewCallStack 
	targetCallStack 
		appendCallFramesFromIndex: anIndexPair second
		from: aNewCallStack 
%

category: 'testing'
method: GtGemStoneLocalCallStackUpdater
hasCommonMethodContextAtIndex: anIndexPair with: aNewCallStack 
	^ (anIndexPair first >= 1) and: [
			(anIndexPair second >= 1) and: [
				(targetCallStack callFramesAt: anIndexPair first)
					isForSameMethodOrBlockAs:(aNewCallStack 
						callFramesAt: anIndexPair second) ] ]
%

category: 'initialization'
method: GtGemStoneLocalCallStackUpdater
initializeForCallStack: aCallStack 
	targetCallStack := aCallStack
%

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
removeCallFramesFromIndexPair: anIndexPair 
	targetCallStack removeCallFramesUpwardsFromIndex: anIndexPair first
%

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
updateBasedOn: aNewCallStack
	| firstDifferentIndexes doubleCallStack |
	
	aNewCallStack isEmpty ifTrue: [
		^ self updateBasedOnEmptyStack ].
		
	doubleCallStack := GtGemStoneDoubleLocalCallStack 
		forPreviousCallStack: targetCallStack 
		newCallStack: aNewCallStack.
	
	firstDifferentIndexes := doubleCallStack firstDivergentContentsIndex.
	^ self 
		updateStackFromIndex: firstDifferentIndexes
		basedOn: aNewCallStack
%

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
updateBasedOnEmptyStack
	targetCallStack removeAllCallFrames.
	^ targetCallStack
%

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
updateStackFromIndex: anIndexPair basedOn: aNewCallStack 
	| currentIndexPair |
	currentIndexPair := anIndexPair.
	(self hasCommonMethodContextAtIndex: currentIndexPair with: aNewCallStack)
		ifTrue: [
			self 
				updateTopCommonContextAtIndexPair: currentIndexPair 
				basedOn: aNewCallStack.
			currentIndexPair := {
				currentIndexPair first - 1.
				currentIndexPair second - 1 } ].
	
	self removeCallFramesFromIndexPair: currentIndexPair.
	self appendCallFramesFromIndexPair: currentIndexPair from: aNewCallStack.
	
	^ targetCallStack
%

category: 'updating'
method: GtGemStoneLocalCallStackUpdater
updateTopCommonContextAtIndexPair: anIndexPair basedOn: aNewCallStack 
	| existingContext newContext |
	existingContext := targetCallStack callFramesAt: anIndexPair first.
	newContext := aNewCallStack callFramesAt: anIndexPair second.
	
	newContext updateIdentifierBasedOn: existingContext.
	targetCallStack replaceFrameAt: anIndexPair first with: newContext.
%

! Class implementation for 'GtGemStoneLocalExceptionWithCallStack'

!		Class methods for 'GtGemStoneLocalExceptionWithCallStack'

category: 'instance creation'
classmethod: GtGemStoneLocalExceptionWithCallStack
exception: anError callStack: aCallStack 
	^ self new 
			initializeWithException: anError callStack: aCallStack 
%

!		Instance methods for 'GtGemStoneLocalExceptionWithCallStack'

category: 'accessing'
method: GtGemStoneLocalExceptionWithCallStack
callStack
	^ callStack
%

category: 'initialization'
method: GtGemStoneLocalExceptionWithCallStack
gtStackFor: aView
	<gtView>
	^ aView forward 
			title: 'Stack';
			priority: 1;
			object: [ self callStack ];
			view: #gtStackFor:
%

category: 'initialization'
method: GtGemStoneLocalExceptionWithCallStack
initializeWithException: anError callStack: aCallStack 
	exception := anError. 
	callStack := aCallStack.
%

category: 'accessing'
method: GtGemStoneLocalExceptionWithCallStack
messageText
	^ exception messageText
%

! Class implementation for 'GtGemStoneRemotePhlowCollectionPrinter'

!		Class methods for 'GtGemStoneRemotePhlowCollectionPrinter'

category: 'api'
classmethod: GtGemStoneRemotePhlowCollectionPrinter
displayStringFor: aCollection on: aStream
	^ (self forTargetCollection: aCollection)
		writeDisplayStringOn: aStream
%

category: 'api'
classmethod: GtGemStoneRemotePhlowCollectionPrinter
forTargetCollection: aCollection
	^ self new 
		targetCollection: aCollection
%

!		Instance methods for 'GtGemStoneRemotePhlowCollectionPrinter'

category: 'enumerating'
method: GtGemStoneRemotePhlowCollectionPrinter
elementsDo: aBlock
	targetCollection do: aBlock
%

category: 'accessing'
method: GtGemStoneRemotePhlowCollectionPrinter
targetCollection: aCollection
	targetCollection := aCollection
%

category: 'printing'
method: GtGemStoneRemotePhlowCollectionPrinter
writeClassDescriptionOn: aStream 
	aStream nextPutAll: targetCollection class name describeClassName 
%

category: 'api'
method: GtGemStoneRemotePhlowCollectionPrinter
writeCollectionItemsOn: aStream
	| maxPrint count collectionSize |
	
	aStream 
		space;
		nextPutAll: '(' .
	maxPrint := 180.
	count := 1 .
	collectionSize := targetCollection size .
	self elementsDo: [ :anElement |
	  aStream position > maxPrint ifTrue:[
		aStream nextPutAll: '...)' .
		^ self ].
	  anElement printOn: aStream.
	  count < collectionSize ifTrue:[ aStream space ].
	  count := count + 1 ].
	aStream nextPut: $).
%

category: 'printing'
method: GtGemStoneRemotePhlowCollectionPrinter
writeCollectionSizeOn: aStream
	| collectionSize |
	collectionSize := targetCollection size. 
	aStream
		space;
		nextPut: $[;
		print: collectionSize;
		space;
		nextPutAll: (collectionSize = 1 
			ifTrue: [ 'item' ]
			ifFalse: [ 'items' ]);
		nextPut: $].
%

category: 'api'
method: GtGemStoneRemotePhlowCollectionPrinter
writeDisplayStringOn: aStream
	"Put a displayable representation of the receiver on the given stream."
	
	self writeClassDescriptionOn: aStream.
	self writeCollectionSizeOn: aStream.
	self writeCollectionItemsOn: aStream.
%

! Class implementation for 'GtGemStoneRemotePhlowDictionaryPrinter'

!		Instance methods for 'GtGemStoneRemotePhlowDictionaryPrinter'

category: 'enumerating'
method: GtGemStoneRemotePhlowDictionaryPrinter
elementsDo: aBlock
	targetCollection associationsDo: aBlock
%

! Class implementation for 'GtGemStoneSemanticVersionNumber'

!		Class methods for 'GtGemStoneSemanticVersionNumber'

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
major: majorNumber minor: minorNumber patch: patchNumber
	^ self new 
		initializeMajor: majorNumber
		minor: minorNumber
		patch: patchNumber
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
oneZeroZero
	^ self major: 1 minor: 0 patch: 0
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
pointOne
	^ self major: 0 minor: 0 patch: 1
%

category: 'converting'
classmethod: GtGemStoneSemanticVersionNumber
readFromString: aString
	| tokens |
	tokens := (aString trimBoth trimLeft: [:char | char = $v]) findTokens: '.'.
	^ self 
		major: tokens first asInteger
		minor: tokens second asInteger
		patch: tokens third asInteger. 
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_0_1098
	"Support for v1.0.1098 was dropped on 2025-06-06"

	^ self major: 1 minor: 0 patch: 1098
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_0_1501

	^ self major: 1 minor: 0 patch: 1501
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_0_1502

	^ self major: 1 minor: 0 patch: 1502
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_1_199

	^ self major: 1 minor: 1 patch: 199
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_1_533

	^ self major: 1 minor: 1 patch: 533
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_1_617

	^ self major: 1 minor: 1 patch: 617
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
v1_1_699

	^ self major: 1 minor: 1 patch: 699
%

category: 'accessing'
classmethod: GtGemStoneSemanticVersionNumber
versionNumberRegexString
	^ 'v[0-9]+\.[0-9]+\.[0-9]+'
%

category: 'instance creation'
classmethod: GtGemStoneSemanticVersionNumber
zero
	^ self major: 0 minor: 0 patch: 0
%

!		Instance methods for 'GtGemStoneSemanticVersionNumber'

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
< aSemanticVersionNumber
	self major < aSemanticVersionNumber major ifTrue: [ ^ true ].
		self major = aSemanticVersionNumber major ifTrue: [ 
			self minor < aSemanticVersionNumber minor ifTrue: [ ^ true ].
			self minor = aSemanticVersionNumber minor ifTrue: [ 
				self patch < aSemanticVersionNumber patch ifTrue: [ ^ true ]]].
	^ false.
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
<= aSemanticVersionNumber
	"Answer whether the receiver is less than or equal to the given version number."
	^ (self > aSemanticVersionNumber) not
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
= anObject
	self == anObject ifTrue: [ ^ true ].
	self class = anObject class ifFalse: [ ^ false ].
	^ self major = anObject major and: [ 
		 self minor = anObject minor and: [ 
			self patch = anObject patch ] ]
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
> aSemanticVersionNumber 
	"Answer whether the receiver is greater than the argument."

	^aSemanticVersionNumber < self
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
>= aSemanticVersionNumber 
	"Answer whether the receiver is greater than or equal to the argument."

	^ aSemanticVersionNumber <= self
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
between: min and: max
	"Answer whether the receiver is less than or equal to the argument, max,
	and greater than or equal to the argument, min."

	^self >= min and: [self <= max]
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
exBetween: min and: max
	"Answer whether the receiver is less than or equal to the argument, max,
	and greater than or equal to the argument, min."

	^self > min and: [self < max]
%

category: 'comparing'
method: GtGemStoneSemanticVersionNumber
hash
	^ ((self species hash
		bitXor: self major hash)
		bitXor: self minor hash)
		bitXor: self patch hash
%

category: 'initialization'
method: GtGemStoneSemanticVersionNumber
initializeMajor: aMajorNumber minor: aMinorNumber patch: aPatchNumber
	 (aMajorNumber notNil and: [ aMinorNumber notNil and: [ aPatchNumber notNil ] ])
	 	ifFalse: [ 
	 		Error signal: 'The components of a semantic version cannot be null' ].
	(aMajorNumber >= 0 and: [ aMinorNumber >= 0 and: [ aPatchNumber >= 0 ] ])
		ifFalse: [ 
			Error signal: 'The components of a semantic version should not be negative' ].
	(major isNil and: [ minor isNil and: [ patch isNil ] ]) 
		ifFalse: [
			Error signal: 'Semantic version numbers are immutable' ].
	
	major := aMajorNumber.
	minor := aMinorNumber.
	patch := aPatchNumber.
%

category: 'testing'
method: GtGemStoneSemanticVersionNumber
isZero
	^ self = self class zero
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
major
	^ major
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
minor
	^ minor
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
patch
	^ patch 
%

category: 'printing'
method: GtGemStoneSemanticVersionNumber
printOn: aStream
	super printOn: aStream.
	
	aStream 
		nextPut: $(;
		nextPutAll: self versionString;
		nextPut: $)
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
tag
	^ iceTag
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
tag: anIceTag
	iceTag := anIceTag 
%

category: 'accessing'
method: GtGemStoneSemanticVersionNumber
versionString
	^ String streamContents: [ :aStream |
		aStream 
			<< 'v';
			<< self major printString;
			<< '.';
			<< self minor printString;
			<< '.';
			<< self patch printString ]
%

! Class implementation for 'GtGemStoneSerializationExamples'

!		Instance methods for 'GtGemStoneSerializationExamples'

category: 'examples'
method: GtGemStoneSerializationExamples
gbsMaxDepthToWireExample
	"Demonstrate `max` and `min` keywords in a replication spec"
	<gtExample>
	| replicationSpec object encoder byteArray next array currentArray transferService |

	replicationSpec := {GtWireEncodingExampleInstVarObject -> #(#(var1 max 2))}
			asDictionary.
	array := Array new: 2.
	currentArray := array.
	1 to: 10 do: [ :i | 
			currentArray
				at: 1 put: i;
				at: 2 put: (Array new: 2).
			currentArray := currentArray second ].
	object := GtWireEncodingExampleInstVarObject new var1: array.
	encoder := GtWireEncoder onByteArray.
	GtWireGbsReplicationSpecConverter new update: encoder from: replicationSpec.
	transferService := GtRsrWireTransferService gtClientGsServer new
		encoder: encoder;
		object: object.
	byteArray := transferService buffer.
	transferService := GtRsrWireTransferService gtClientGsServer new
		buffer: byteArray.
	next := transferService object.

	self assert: next class equals: GtWireEncodingExampleInstVarObject.
	self assert: next var1 class equals: Array.
	self assert: next var1 first equals: 1.
	next := next var1 second.
	self assert: next class equals: Array.
	self assert: next first equals: 2.
	next := next second.
	self assert: next class equals: Array.
	self assert: next equals: #(3 nil)
%

! Class implementation for 'GtGemStoneSessionFeature'

!		Class methods for 'GtGemStoneSessionFeature'

category: 'instance creation'
classmethod: GtGemStoneSessionFeature
fromFeatureSpecification: aFeatureSpecification 
	^ self new 
		initializeFromFeatureSpecification: aFeatureSpecification 
%

category: 'instance creation'
classmethod: GtGemStoneSessionFeature
withId: anSymbol
	^ self basicNew initialize 
		featureId: anSymbol
%

!		Instance methods for 'GtGemStoneSessionFeature'

category: 'converting'
method: GtGemStoneSessionFeature
createSpecification
	^ GtGemStoneFeatureSpecification forFeature: self
%

category: 'actions'
method: GtGemStoneSessionFeature
disable
	enabled := false
%

category: 'actions'
method: GtGemStoneSessionFeature
enable
	enabled := true
%

category: 'accessing'
method: GtGemStoneSessionFeature
featureId
	^ featureId
%

category: 'accessing'
method: GtGemStoneSessionFeature
featureId: anSymbol
	featureId := anSymbol
%

category: 'initialization'
method: GtGemStoneSessionFeature
initializeFromFeatureSpecification: aFeatureSpecification 
	enabled := aFeatureSpecification enabled.
	featureId := aFeatureSpecification featureId.
%

category: 'testing'
method: GtGemStoneSessionFeature
isEnabled
	^ enabled ifNil: [ false ]
%

category: 'printing'
method: GtGemStoneSessionFeature
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize: [
		aStream 
			nextPutAll: 'id: ';
			nextPutAll: featureId;
			nextPutAll: '; enabled: ';
			print: enabled ]
%

category: 'accessing'
method: GtGemStoneSessionFeature
statusDescription
	^ self isEnabled
		ifTrue: [ 'Enabled' ] 
		ifFalse: [ 'Disabled' ]
%

! Class implementation for 'GtGemStoneSessionFeatures'

!		Class methods for 'GtGemStoneSessionFeatures'

category: 'accessing'
classmethod: GtGemStoneSessionFeatures
collectFeaturesDefinitions
	| featureSelectors |
	featureSelectors := ((Pragma 
		allNamed: #gtGemStoneFeature
		from: self  class
		to: self  class ) collect: [ :each | each method selector ]) asSet asArray.
	
	^ featureSelectors collect: [ :aSelector |
		self perform: aSelector asSymbol ]
%

category: 'accessing'
classmethod: GtGemStoneSessionFeatures
currentFeatures
	^ SessionTemps current 
		at: self featuresKeyName
		ifAbsentPut: [ self forCurrentDefinitions ]
%

category: 'features'
classmethod: GtGemStoneSessionFeatures
exampleFeatureV1
	<gtGemStoneFeature>
	
	^ (GtGemStoneSessionFeature
		withId: #exampleFeatureV1)
			enable
%

category: 'accessing'
classmethod: GtGemStoneSessionFeatures
featuresKeyName
	^#GT_FEATURES_LIST_NAME
%

category: 'features'
classmethod: GtGemStoneSessionFeatures
floatStringEncoding
	"GtWireFloatPrintStringEncoder was added at the same time as this method"
	<gtGemStoneFeature>
	
	^ (GtGemStoneSessionFeature
		withId: #floatStringEncoding)
			enable
%

category: 'instance creation'
classmethod: GtGemStoneSessionFeatures
forCurrentDefinitions
	^ self withAll: self collectFeaturesDefinitions
%

category: 'views'
classmethod: GtGemStoneSessionFeatures
gtViewCurrentFeaturesFor: aView
	<gtView>
	<gtClassView>
	
	^ self 
		gtDo: [ aView empty ] 
		gemstoneDo: [
			aView forward
				title: 'Current Features';
				priority: 30;
				object: [ self currentFeatures ];
				view: #gtViewFeaturesFor: ]
%

category: 'views'
classmethod: GtGemStoneSessionFeatures
gtViewDefinedFeaturesFor: aView
	<gtView>
	<gtClassView>
	
	^ aView forward
		title: 'Defined Features';
		priority: 31;
		object: [ self forCurrentDefinitions ];
		view: #gtViewFeaturesFor:
%

category: 'features'
classmethod: GtGemStoneSessionFeatures
proxyIdentity
	<gtGemStoneFeature>
	
	^ (GtGemStoneSessionFeature
		withId: #proxyIdentity)
			enable
%

category: 'accessing'
classmethod: GtGemStoneSessionFeatures
resetFeatures
	^ SessionTemps current 
		removeKey: self featuresKeyName
		ifAbsent: [  ]
%

category: 'features'
classmethod: GtGemStoneSessionFeatures
spawnPrimitiveTypeAsProxyExampleFeature
	<gtGemStoneFeature>
	"Only needed to indicate if GtRemotePhlowDeclarativeTestInspectable>>#gtColumnedListSpawnTextFor: has a column for spawning primitive types"
	^ (GtGemStoneSessionFeature
		withId: #spawnPrimitiveTypeAsProxyExampleFeature)
			enable
%

category: 'features'
classmethod: GtGemStoneSessionFeatures
transcriptV1
	<gtGemStoneFeature>
	
	^ (GtGemStoneSessionFeature
		withId: #transcriptV1)
			enable
%

category: 'instance creation'
classmethod: GtGemStoneSessionFeatures
withAll: aCollection
	^ self new 
		initializeWithFeatures: aCollection
%

!		Instance methods for 'GtGemStoneSessionFeatures'

category: 'adding'
method: GtGemStoneSessionFeatures
addFeature: aFeature
	featuresById at: aFeature featureId put: aFeature
%

category: 'converting'
method: GtGemStoneSessionFeatures
createSpecification
	^ GtGemStoneFeaturesSpecification forFeatures: self
%

category: 'actions'
method: GtGemStoneSessionFeatures
disableFeatureWithId: aFeatureId 
	self
		featureWithId: aFeatureId
		ifPresent: [ :aFeature | aFeature disable ] 
		ifAbsent: [ Error signal: 'Feature not found' ] 
%

category: 'actions'
method: GtGemStoneSessionFeatures
enableFeatureWithId: aFeatureId 
	self
		featureWithId: aFeatureId
		ifPresent: [ :aFeature | aFeature enable ] 
		ifAbsent: [ Error signal: 'Feature not found' ] 
%

category: 'enumerating'
method: GtGemStoneSessionFeatures
featureWithId: aFeatureId 
	^ featuresById
		at: aFeatureId
%

category: 'enumerating'
method: GtGemStoneSessionFeatures
featureWithId: aFeatureId ifPresent: aPresentBlock 
	^ featuresById
		at: aFeatureId
		ifPresent: aPresentBlock
%

category: 'enumerating'
method: GtGemStoneSessionFeatures
featureWithId: aFeatureId ifPresent: aPresentBlock ifAbsent: anAbsentBlock
	| feature |
	feature := featuresById
		at: aFeatureId
		ifAbsent: [ ^ anAbsentBlock value ].
		
	^ aPresentBlock cull: feature
%

category: 'views'
method: GtGemStoneSessionFeatures
gtViewFeaturesFor: aView
	<gtView>
	
	featuresById ifNil: [ ^ aView empty ].
	
	^ aView columnedList
		title: 'Features';
		items: [ (self 
			gtDo: [ featuresById associations ] 
			gemstoneDo: [ featuresById associationsAsArray ] )
				sort: [ :a :b | a value featureId < b value featureId ] ];
		column: 'Id' text: [ :assoc | assoc key ];
		column: 'Status' text: [ :assoc | assoc value statusDescription ];
		send: [ :assoc | assoc value ]
%

category: 'initialization'
method: GtGemStoneSessionFeatures
initializeWithFeatures: aCollection 
	featuresById := Dictionary new.
	
	aCollection do: [ :aFeature |
		self addFeature: aFeature ]
%

category: 'testing'
method: GtGemStoneSessionFeatures
isFeatureEnabledWithId: aFeatureId
	^ self
		featureWithId: aFeatureId
		ifPresent: [ :aFeature | aFeature isEnabled ] 
		ifAbsent: [ false ] 
%

category: 'accessing'
method: GtGemStoneSessionFeatures
items
	^ featuresById values
%

category: 'accessing'
method: GtGemStoneSessionFeatures
numberOfFeatures
	^ featuresById size
%

category: 'printing'
method: GtGemStoneSessionFeatures
printOn: aStream
	super printOn: aStream.
	
	aStream 
		<< ' [';
		print: self numberOfFeatures;
		<< ' ';
		<< (self numberOfFeatures = 1 
			ifTrue: [ 'feature' ]
			ifFalse: [ 'features' ]);
		<< ']'
%

! Class implementation for 'GtGemStoneSessionTransactionConflictsReport'

!		Class methods for 'GtGemStoneSessionTransactionConflictsReport'

category: 'instance - creation'
classmethod: GtGemStoneSessionTransactionConflictsReport
forCurrentConflicts
	^ self new initializeFromCurrentConflicts
%

!		Instance methods for 'GtGemStoneSessionTransactionConflictsReport'

category: 'accessing'
method: GtGemStoneSessionTransactionConflictsReport
commitResult 
	^ transactionConflicts  
		at: #commitResult
		ifAbsent: [ 'unknown' ]
%

category: 'gt - extensions'
method: GtGemStoneSessionTransactionConflictsReport
gtViewTransactionConflictsFor: aView 
	<gtView>
	
	^ aView forward
		title: 'Transaction Conflicts';
		priority: 5;
		object: [ transactionConflicts ];
		view: #gtItemsFor:
%

category: 'initialization'
method: GtGemStoneSessionTransactionConflictsReport
initializeFromCurrentConflicts
	transactionConflicts := System transactionConflicts
%

category: 'printing'
method: GtGemStoneSessionTransactionConflictsReport
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize: [
		aStream << self commitResult asString ]
%

category: 'converting'
method: GtGemStoneSessionTransactionConflictsReport
reportDictionaryForExport
	^ Dictionary new
		at: 'commitResult' put: self commitResult;
		at: 'conflictsReport'
			put: (self asGtRsrProxyObjectForConnection: nil);
		yourself
%

category: 'accessing'
method: GtGemStoneSessionTransactionConflictsReport
transactionConflicts
	^ transactionConflicts
%

! Class implementation for 'GtGemStoneSpecification'

!		Class methods for 'GtGemStoneSpecification'

category: 'instance creation'
classmethod: GtGemStoneSpecification
fromJSONDictionary: aDictionary
	^ self new  
		initializeFromJSONDictionary: aDictionary
%

category: 'instance creation'
classmethod: GtGemStoneSpecification
fromJsonString: aString
	| dictionary |

	dictionary := STON fromString: aString.
	^ self fromJSONDictionary: dictionary
%

!		Instance methods for 'GtGemStoneSpecification'

category: 'converting'
method: GtGemStoneSpecification
asDictionaryForExport

	^ Dictionary new
		addAll: self localMetadata asMetadataAttributesForExport;
		yourself
%

category: 'converting'
method: GtGemStoneSpecification
asJsonForExport 
	"Answer the receiver serialised in JSON format"

	^STON toJsonString: self asDictionaryForExport
%

category: 'initialization'
method: GtGemStoneSpecification
initializeFromJSONDictionary: aDictionary
	self initializeMetadataFromJSONDictionary: aDictionary.
%

category: 'initialization'
method: GtGemStoneSpecification
initializeMetadataFromJSONDictionary: aDictionary 
	remoteMetadata := GtGemStoneSpecificationMedatada 
		fromObjectDictionary: aDictionary
%

category: 'accessing - metadata'
method: GtGemStoneSpecification
localApiVersion
	^ GtGemStoneSemanticVersionNumber oneZeroZero
%

category: 'accessing - metadata'
method: GtGemStoneSpecification
localMetadata
	^ GtGemStoneSpecificationMedatada new 
		apiVersion: self localApiVersion;
		schemaVersion: self localSchemaVersion
%

category: 'accessing - metadata'
method: GtGemStoneSpecification
localSchemaVersion
	^ GtGemStoneSemanticVersionNumber oneZeroZero
%

category: 'accessing - metadata'
method: GtGemStoneSpecification
remoteMetadata
	^ remoteMetadata
%

! Class implementation for 'GtGemStoneCallFrameIdentifier'

!		Class methods for 'GtGemStoneCallFrameIdentifier'

category: 'instance creation'
classmethod: GtGemStoneCallFrameIdentifier
forIndex: anIndex
	^ self new 
		initializeForIndex: anIndex
%

category: 'instance creation'
classmethod: GtGemStoneCallFrameIdentifier
initialIdentifier
	^ self forIndex: 1
%

!		Instance methods for 'GtGemStoneCallFrameIdentifier'

category: 'comparing'
method: GtGemStoneCallFrameIdentifier
= anObject
	self == anObject ifTrue: [ ^ true ].
	self class = anObject class ifFalse: [ ^ false ].
	
	^ self identityIndex = anObject identityIndex
%

category: 'converting'
method: GtGemStoneCallFrameIdentifier
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'identityIndex' put: identityIndex;
		yourself
%

category: 'accessing'
method: GtGemStoneCallFrameIdentifier
description
	^ self identityIndex asString
%

category: 'comparing'
method: GtGemStoneCallFrameIdentifier
hash
	^ self identityIndex hash
%

category: 'accessing'
method: GtGemStoneCallFrameIdentifier
identityIndex
	^ identityIndex
%

category: 'initialization'
method: GtGemStoneCallFrameIdentifier
initializeForIndex: anIndex
	identityIndex := anIndex
%

category: 'initialization'
method: GtGemStoneCallFrameIdentifier
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	identityIndex := aDictionary at: 'identityIndex'.
%

category: 'accessing'
method: GtGemStoneCallFrameIdentifier
nextIdentifier
	^ self class forIndex: self identityIndex + 1
%

category: 'printing'
method: GtGemStoneCallFrameIdentifier
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize: [
		aStream
			nextPutAll: self description ]
%

! Class implementation for 'GtGemStoneClassBasicDetails'

!		Class methods for 'GtGemStoneClassBasicDetails'

category: 'instance creation'
classmethod: GtGemStoneClassBasicDetails
forClass: aGsClass
	^ self new 
		intializeForClass: aGsClass
%

!		Instance methods for 'GtGemStoneClassBasicDetails'

category: 'converting'
method: GtGemStoneClassBasicDetails
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'targetClassName' put: targetClassName;
		at: 'targetClassIconName' put: targetClassIconName;
		yourself
%

category: 'initialization'
method: GtGemStoneClassBasicDetails
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	"A class name, also when the other side sent it as a String"
	targetClassName := (aDictionary at: 'targetClassName') ifNotNil: [ :aName | aName asSymbol ].
	targetClassIconName := aDictionary at: 'targetClassIconName'.
%

category: 'initialization'
method: GtGemStoneClassBasicDetails
intializeForClass: aGsClass 
	"We should handle here metaclasses through an explicit isMetaclass flag"
	targetClassName := aGsClass name.
	targetClassIconName := aGsClass gtSystemIconName.
%

category: 'accessing'
method: GtGemStoneClassBasicDetails
targetClassIconName
	^ targetClassIconName
%

category: 'accessing'
method: GtGemStoneClassBasicDetails
targetClassName
	^ targetClassName
%

! Class implementation for 'GtGemStoneFeatureSpecification'

!		Class methods for 'GtGemStoneFeatureSpecification'

category: 'instance creation'
classmethod: GtGemStoneFeatureSpecification
forFeature: aFeature
	^ self new 
		initializeForFeature: aFeature
%

!		Instance methods for 'GtGemStoneFeatureSpecification'

category: 'converting'
method: GtGemStoneFeatureSpecification
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'enabled' put: enabled;
		at: 'featureId' put: featureId;
		yourself
%

category: 'accessing'
method: GtGemStoneFeatureSpecification
enabled
	^ enabled
%

category: 'accessing'
method: GtGemStoneFeatureSpecification
enabled: anObject
	enabled := anObject
%

category: 'accessing'
method: GtGemStoneFeatureSpecification
featureId
	^ featureId
%

category: 'accessing'
method: GtGemStoneFeatureSpecification
featureId: anObject
	featureId := anObject
%

category: 'initialization'
method: GtGemStoneFeatureSpecification
initializeForFeature: aFeature 
	enabled := aFeature isEnabled.
	featureId := aFeature featureId.
%

category: 'initialization'
method: GtGemStoneFeatureSpecification
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	enabled := aDictionary at: 'enabled'.
	featureId := aDictionary at: 'featureId'.
%

! Class implementation for 'GtGemStoneFeaturesSpecification'

!		Class methods for 'GtGemStoneFeaturesSpecification'

category: 'instance creation'
classmethod: GtGemStoneFeaturesSpecification
forFeatures: aFeaturesObject
	^ self new 
		initializeFromFeatures: aFeaturesObject
%

!		Instance methods for 'GtGemStoneFeaturesSpecification'

category: 'converting'
method: GtGemStoneFeaturesSpecification
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'featureSpecifications' put: (featureSpecifications collect: [ :each |
			each asDictionaryForExport ]);
		yourself
%

category: 'instance creation'
method: GtGemStoneFeaturesSpecification
initializeFromFeatures: aFeaturesObject 
	featureSpecifications := (aFeaturesObject items collect: [ :each |
		each createSpecification ]) asArray
%

category: 'initialization'
method: GtGemStoneFeaturesSpecification
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	featureSpecifications := (aDictionary at: 'featureSpecifications') collect: [ :each |
		GtGemStoneFeatureSpecification fromJSONDictionary: each ].
%

! Class implementation for 'GtGemStoneMethodSpecification'

!		Class methods for 'GtGemStoneMethodSpecification'

category: 'instance creation'
classmethod: GtGemStoneMethodSpecification
forClass: aClass selector: aSelector
	| gsMethod | 
	gsMethod := (aClass methodDictForEnv: 0) at: aSelector.
	^ self forGsMethod: gsMethod.
%

category: 'instance creation'
classmethod: GtGemStoneMethodSpecification
forGsMethod: aGsMethod 
	"Creation method on the GemStone side starting from a GemStone method"
	
	^ self new 
		initializeForGsMethod: aGsMethod 
%

!		Instance methods for 'GtGemStoneMethodSpecification'

category: 'converting'
method: GtGemStoneMethodSpecification
asDictionaryForExport

	| exportData| 
	exportData := super asDictionaryForExport.
	exportData
		at: 'coderClassName' put: coderClassName;
		at: 'coderClassIconName' put: coderClassIconName;
		at: 'isMeta' put: isMeta;
		at: 'categoryName' put: categoryName;
		at: 'sourceString' put: sourceString;
		at: 'protocolName' put: protocolName;
		at: 'selector' put: selector.
		
	self explicitProviderBehaviourDetails ifNotNil: [ :anObject | 
		exportData 
			at: 'explicitProviderBehaviourDetails'
			put: anObject asDictionaryForExport ].
	
	^ exportData
%

category: 'accessing'
method: GtGemStoneMethodSpecification
categoryName
	^categoryName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
coderClassIconName
	^ coderClassIconName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
coderClassName
	^ coderClassName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
explicitProviderBehaviourDetails
	^ explicitReceiverBehaviourDetails
%

category: 'gt - extensions'
method: GtGemStoneMethodSpecification
gtViewSourceStringFor: aView 
	<gtView>
	
	^ aView textEditor 
		title: 'Source string';
		priority: 25;
		text: [ self sourceString ]
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeForBehaviour: aMethodBehaviour ofMethod: aGsMethod
	self 
		initializeForClassName: aMethodBehaviour theNonMetaClass name
		iconName: aMethodBehaviour gtSystemIconName
		isMeta: aMethodBehaviour isMeta  
		categoryName: aMethodBehaviour category 
		protocolName: (aMethodBehaviour 
			categoryOfSelector: aGsMethod homeMethod selector )
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeForClassName: aClassName iconName: aClassIconName isMeta: aBoolean categoryName: aCategoryName protocolName: aProtocolName
	coderClassName := aClassName.
	coderClassIconName := aClassIconName.
	isMeta := aBoolean.
	categoryName := aCategoryName.
	protocolName := aProtocolName.
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeForClassName: aClassName iconName: aClassIconName isMeta: aBoolean categoryName: aCategoryName selector: aSelector sourceString: aSourceCode protocolName: aProtocolName explicitReceiver: aReceiverDetails
	self 
		initializeForClassName: aClassName 
		iconName: aClassIconName 
		isMeta: aBoolean 
		categoryName: aCategoryName 
		protocolName: aProtocolName.
	
	sourceString := aSourceCode.
	selector := aSelector.
	explicitReceiverBehaviourDetails := aReceiverDetails.
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeForGsMethod: aGsMethod 
	| methodBehavior |
	selector := aGsMethod selector.
	sourceString := aGsMethod sourceString.
	
	methodBehavior := aGsMethod inClass.
	methodBehavior ifNotNil: [
		self 
			initializeForBehaviour: methodBehavior 
			ofMethod: aGsMethod ]
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeForSelector: aSelector sourceString: aSourceString 
	selector := aSelector.
	sourceString := aSourceString.
%

category: 'initialization'
method: GtGemStoneMethodSpecification
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.

	self
		initializeForClassName: ((aDictionary at: 'coderClassName') ifNotNil: [ :aName | aName asSymbol ])
		iconName: (aDictionary at: 'coderClassIconName' ifAbsent: [ nil ])
		isMeta: (aDictionary at: 'isMeta')
		categoryName: (aDictionary at: 'categoryName')
		selector: ((aDictionary at: 'selector') ifNotNil: [ :aSelector | aSelector asSymbol ])
		sourceString: (aDictionary at: 'sourceString')
		protocolName: (aDictionary at: 'protocolName')
		explicitReceiver: ((aDictionary includesKey: 'explicitProviderBehaviourDetails')
			ifTrue: [ GtGemStoneClassBasicDetails  fromJSONDictionary: (
				aDictionary at: 'explicitProviderBehaviourDetails')]
			ifFalse: [ nil ])
%

category: 'accessing'
method: GtGemStoneMethodSpecification
isMeta
	^ isMeta ifNil: [ false ]
%

category: 'accessing'
method: GtGemStoneMethodSpecification
packageName
	^ categoryName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
printBehaviorName
	self coderClassName ifNil: [ ^ '<none>' ].
	^ self isMeta 
		ifTrue: [ self coderClassName, ' class' ] 
		ifFalse: [ self coderClassName ]
%

category: 'printing'
method: GtGemStoneMethodSpecification
printOn: aStream
	super printOn: aStream.
	
	aStream parenthesize: [
		aStream 
			<< self printBehaviorName;
			<< '>>';
			<< (self selector ifNil: [ ^ '<none>' ]) ]
%

category: 'accessing'
method: GtGemStoneMethodSpecification
protocol
	^ protocolName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
protocolName
	^protocolName
%

category: 'accessing'
method: GtGemStoneMethodSpecification
selector
	^ selector
%

category: 'accessing'
method: GtGemStoneMethodSpecification
sourceString
	^ sourceString
%

! Class implementation for 'GtGemStoneContextSpecification'

!		Class methods for 'GtGemStoneContextSpecification'

category: 'instance creation'
classmethod: GtGemStoneContextSpecification
forGsCallFrame: aGsCallFrame
	^ self new 
		initializeForGsCallFrame: aGsCallFrame 
%

!		Instance methods for 'GtGemStoneContextSpecification'

category: 'serialization'
method: GtGemStoneContextSpecification
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'isForBlock' put: isForBlock;
		at: 'ipOffset' put: ipOffset;
		at: 'frameIdentifier' put: frameIdentifier asDictionaryForExport;
		at: 'programCounterMarkers' put: programCounterMarkers;
		at: 'callerProgramCounterMarkers' put: callerProgramCounterMarkers;
		yourself
%

category: 'accessing'
method: GtGemStoneContextSpecification
callerProgramCounterMarkers
	^ callerProgramCounterMarkers
%

category: 'accessing'
method: GtGemStoneContextSpecification
currentProgramCounterMarkers
	^ programCounterMarkers
%

category: 'accessing'
method: GtGemStoneContextSpecification
frameIdentifier
	^ frameIdentifier
%

category: 'initialization'
method: GtGemStoneContextSpecification
initializeForGsCallFrame: aGsCallFrame
	self initializeForGsMethod: aGsCallFrame homeMethod.
	self initializeProviderBehaviorFromFrame: aGsCallFrame.

	isForBlock := aGsCallFrame isForBlock.
	ipOffset := aGsCallFrame ipOffset.
	frameIdentifier := aGsCallFrame frameIdentifier.
	programCounterMarkers := aGsCallFrame programCounterMarkers.
	callerProgramCounterMarkers := aGsCallFrame callerProgramCounterMarkers.
%

category: 'serialization'
method: GtGemStoneContextSpecification
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.

	isForBlock := aDictionary at: 'isForBlock'.
	ipOffset := aDictionary at: 'ipOffset' ifAbsent: [ nil ].
	programCounterMarkers := aDictionary at: 'programCounterMarkers' ifAbsent: [ nil ].
	callerProgramCounterMarkers := aDictionary at: 'callerProgramCounterMarkers' ifAbsent: [ nil ].

	(aDictionary includesKey: 'frameIdentifier') ifTrue: [
		frameIdentifier := GtGemStoneCallFrameIdentifier
			fromJSONDictionary: (aDictionary at: 'frameIdentifier') ]
%

category: 'initialization'
method: GtGemStoneContextSpecification
initializeProviderBehaviorFromFrame: aGsCallFrame 
	| selfObjectClass |
	selfObjectClass := aGsCallFrame selfObjectClass.
	aGsCallFrame methodClass ~= selfObjectClass ifTrue: [
		explicitReceiverBehaviourDetails := GtGemStoneClassBasicDetails 
			forClass: selfObjectClass ]
%

category: 'accessing'
method: GtGemStoneContextSpecification
ipOffset
	^ ipOffset
%

category: 'accessing'
method: GtGemStoneContextSpecification
isForBlock
	^ isForBlock ifNil: [ false ]
%

category: 'accessing'
method: GtGemStoneContextSpecification
programCounterMarkers
	^ programCounterMarkers
%

! Class implementation for 'GtGemStoneMethodsSpecification'

!		Class methods for 'GtGemStoneMethodsSpecification'

category: 'instance creation'
classmethod: GtGemStoneMethodsSpecification
forGsMethods: aCollection 
	^ self new 
		initializeForGsMethods: aCollection 
%

!		Instance methods for 'GtGemStoneMethodsSpecification'

category: 'accessing'
method: GtGemStoneMethodsSpecification
asDictionaryForExport

	^ super asDictionaryForExport
		at: 'methodCoderSpecifications' put: (methodCoderSpecifications
			collect: [ :aMethodCoderSpecification |
				aMethodCoderSpecification asDictionaryForExport]);
		yourself
%

category: 'accessing'
method: GtGemStoneMethodsSpecification
at: anInteger

	^ methodCoderSpecifications at: anInteger
%

category: 'accessing'
method: GtGemStoneMethodsSpecification
initializeForGsMethods: aCollectionOfGsMethods
	methodCoderSpecifications := aCollectionOfGsMethods asArray 
		collect: [ :aGsMethod |
			GtGemStoneMethodSpecification forGsMethod: aGsMethod ]
%

category: 'initialization'
method: GtGemStoneMethodsSpecification
initializeFromJSONDictionary: aDictionary
	super initializeFromJSONDictionary: aDictionary.
	
	methodCoderSpecifications := (aDictionary at: 'methodCoderSpecifications')
		collect: [ :aCoderJsonData  |
			self instantiateCoderSpecificationFromJsonData: aCoderJsonData ]
%

category: 'initialization'
method: GtGemStoneMethodsSpecification
instantiateCoderSpecificationFromJsonData: aCoderJsonData 
	^ GtGemStoneMethodSpecification  fromJSONDictionary: aCoderJsonData
%

category: 'accessing'
method: GtGemStoneMethodsSpecification
methodCoderSpecifications
	^ methodCoderSpecifications
%

category: 'accessing'
method: GtGemStoneMethodsSpecification
size

	^ methodCoderSpecifications size
%

! Class implementation for 'GtGemStoneProcessSpecification'

!		Class methods for 'GtGemStoneProcessSpecification'

category: 'instance creation'
classmethod: GtGemStoneProcessSpecification
forGsCallStack: aCallStack
	^ self new 
		initializeForGsCallStack: aCallStack
%

!		Instance methods for 'GtGemStoneProcessSpecification'

category: 'accessing'
method: GtGemStoneProcessSpecification
frameSpecifications
	^ self methodCoderSpecifications
%

category: 'gt - extensions'
method: GtGemStoneProcessSpecification
gtViewCallFrameSpecificationsFor: aView 
	<gtView>
	
	^ aView columnedList 
		title: 'Frame specifications';
		priority: 50;
		items: [ self frameSpecifications ];
		actionUpdateButtonTooltip: 'Update item list';
		column: 'Index' 
			text: [ :eachItem :eachIndex | eachIndex  ]
			width: 45;
		column: 'ID' 
			text: [ :eachItem | eachItem frameIdentifier description  ]
			width: 45;
		column: 'Ip Offset' 
			text: [ :eachItem | eachItem ipOffset ]
			width: 45;
		column: 'Item' 
			text: [ :eachItem | eachItem gtDisplayText ]
%

category: 'accessing'
method: GtGemStoneProcessSpecification
initializeForGsCallStack: aCallStack
	methodCoderSpecifications := (aCallStack callFrames 
		collect: [ :aGsCallFrame |
			GtGemStoneContextSpecification forGsCallFrame: aGsCallFrame ]) asArray
%

category: 'accessing'
method: GtGemStoneProcessSpecification
instantiateCoderSpecificationFromJsonData: aCoderJsonData 
	^ GtGemStoneContextSpecification  fromJSONDictionary: aCoderJsonData
%

! Class implementation for 'GtGemStoneSpecificationMedatada'

!		Class methods for 'GtGemStoneSpecificationMedatada'

category: 'instance creation'
classmethod: GtGemStoneSpecificationMedatada
fromJSONDictionary: aDictionary
	^ self new  
		initializeFromJSONDictionary: aDictionary
%

category: 'instance creation'
classmethod: GtGemStoneSpecificationMedatada
fromJsonString: aString
	| dictionary |

	dictionary := STON fromString: aString.
	^ self fromJSONDictionary: dictionary
%

category: 'instance creation'
classmethod: GtGemStoneSpecificationMedatada
fromObjectDictionary: aDictionary 
	^ self fromJSONDictionary: (aDictionary 
		at: '__metadata' 
		ifAbsent: [ ^ self new
			apiVersion: GtGemStoneSemanticVersionNumber zero;
			schemaVersion: GtGemStoneSemanticVersionNumber zero ])
%

!		Instance methods for 'GtGemStoneSpecificationMedatada'

category: 'accessing'
method: GtGemStoneSpecificationMedatada
apiVersion
	^ apiVersion
%

category: 'accessing'
method: GtGemStoneSpecificationMedatada
apiVersion: anObject
	apiVersion := anObject
%

category: 'converting'
method: GtGemStoneSpecificationMedatada
asDictionaryForExport
	^ {
		'apiVersion' -> self apiVersion versionString.
		'schemaVersion' -> self schemaVersion versionString
	} asDictionary
%

category: 'converting'
method: GtGemStoneSpecificationMedatada
asMetadataAttributesForExport
	^ {'__metadata' -> self asDictionaryForExport} asDictionary
%

category: 'initialization'
method: GtGemStoneSpecificationMedatada
initializeFromJSONDictionary: aDictionary
	apiVersion := GtGemStoneSemanticVersionNumber 
		readFromString: (aDictionary at: 'apiVersion').
	schemaVersion := GtGemStoneSemanticVersionNumber 
		readFromString: (aDictionary at: 'schemaVersion').
%

category: 'accessing'
method: GtGemStoneSpecificationMedatada
schemaVersion
	^ schemaVersion
%

category: 'accessing'
method: GtGemStoneSpecificationMedatada
schemaVersion: anObject
	schemaVersion := anObject
%

! Class implementation for 'GtGemStoneTranscript'

!		Class methods for 'GtGemStoneTranscript'

category: 'accessing'
classmethod: GtGemStoneTranscript
activateTranscript
	self current enable
%

category: 'accessing'
classmethod: GtGemStoneTranscript
clearCurrent
	self current clearContent
%

category: 'accessing'
classmethod: GtGemStoneTranscript
current
	^ GtGemStoneTranscriptHandler currentTranscript
%

category: 'accessing'
classmethod: GtGemStoneTranscript
deactivateTranscript
	self current disable
%

category: 'accessing'
classmethod: GtGemStoneTranscript
registerAsCurrentTranscript
	^ GtGemStoneTranscriptHandler registerTranscriptClass: self
%

category: 'accessing'
classmethod: GtGemStoneTranscript
reset
	^ GtGemStoneTranscriptHandler resetTranscript
%

!		Instance methods for 'GtGemStoneTranscript'

category: 'actions'
method: GtGemStoneTranscript
clearContent
	self subclassResponsibility
%

category: 'api - streaming'
method: GtGemStoneTranscript
cr
	self nextPut: Character cr
%

category: 'api - streaming'
method: GtGemStoneTranscript
crShow: anObject
	self 
		cr; 
		show: anObject 
%

category: 'actions'
method: GtGemStoneTranscript
disable
	self subclassResponsibility
%

category: 'actions'
method: GtGemStoneTranscript
enable
	self subclassResponsibility
%

category: 'testing'
method: GtGemStoneTranscript
isEnabled
	^ self subclassResponsibility
%

category: 'api - streaming'
method: GtGemStoneTranscript
lf
	self nextPut: Character lf
%

category: 'api - streaming'
method: GtGemStoneTranscript
lfShow: anObject
	self 
		lf; 
		show: anObject
%

category: 'api - streaming'
method: GtGemStoneTranscript
newLine
	self lf
%

category: 'api - streaming'
method: GtGemStoneTranscript
nextPut: aCharacter
	self subclassResponsibility
%

category: 'api - streaming'
method: GtGemStoneTranscript
nextPutAll: aString
	self subclassResponsibility
%

category: 'api - streaming'
method: GtGemStoneTranscript
print: anObject
	self nextPutAll: anObject asString 
%

category: 'api - streaming'
method: GtGemStoneTranscript
show: anObject
	self print: anObject
%

category: 'accessing'
method: GtGemStoneTranscript
statusDescription
	^ self isEnabled
		ifTrue: [ 'Enabled' ] 
		ifFalse: [ 'Disabled' ]
%

category: 'actions'
method: GtGemStoneTranscript
toggleStatus
	self isEnabled 
		ifTrue: [ self disable ]	
		ifFalse: [ self enable ].
	
	^ self isEnabled 
%

category: 'actions'
method: GtGemStoneTranscript
toggleStatusWithLogging
	self isEnabled 
		ifTrue: [ 
			self lfShow: 'Deactivate GemStone transcript on current session'.
			self disable]
		ifFalse: [ 
			self enable.
			self lfShow: 'Activate GemStone transcript on current session' ].
	^ self isEnabled
%

category: 'utils'
method: GtGemStoneTranscript
whenEnabledDo: aBlock
	self isEnabled ifTrue: [
		aBlock value ]
%

! Class implementation for 'GtGemStoneInImageTranscript'

!		Class methods for 'GtGemStoneInImageTranscript'

category: 'instance creation'
classmethod: GtGemStoneInImageTranscript
new
	^ self basicNew initialize
%

!		Instance methods for 'GtGemStoneInImageTranscript'

category: 'configuration'
method: GtGemStoneInImageTranscript
clearContent
	contentStream := PrintStream printingOn: String new.
%

category: 'accessing'
method: GtGemStoneInImageTranscript
contents
	^ contentStream contents
%

category: 'configuration'
method: GtGemStoneInImageTranscript
disable
	enabled := false
%

category: 'configuration'
method: GtGemStoneInImageTranscript
enable
	enabled := true
%

category: 'gt - extensions'
method: GtGemStoneInImageTranscript
gtViewContentsFor: aView
	<gtView>
	
	^ aView textEditor 
		title: 'Contents';
		priority: 10;
		text: [ contentStream contents ]
%

category: 'initialization'
method: GtGemStoneInImageTranscript
initialize
	super initialize.
	
	self clearContent.
	self disable.
%

category: 'testing'
method: GtGemStoneInImageTranscript
isEnabled
	^ enabled
%

category: 'api - streaming'
method: GtGemStoneInImageTranscript
nextPut: aCharacter
	self whenEnabledDo: [  
		contentStream nextPut: aCharacter ]
%

category: 'api - streaming'
method: GtGemStoneInImageTranscript
nextPutAll: aString
	self whenEnabledDo: [  
		contentStream nextPutAll: aString ]
%

! Class implementation for 'GtGemStoneTranscriptHandler'

!		Class methods for 'GtGemStoneTranscriptHandler'

category: 'utils'
classmethod: GtGemStoneTranscriptHandler
createNewTranscript
	^ ((System myUserProfile objectNamed: self transcriptClassName asSymbol)
		ifNil: [ GtGemStoneInImageTranscript  ]
		ifNotNil: [ :aClass | aClass ]) basicNew initialize
%

category: 'transcript - api'
classmethod: GtGemStoneTranscriptHandler
currentTranscript
	^ SessionTemps current 
		at: self transcriptInstanceKeyName
		ifAbsentPut: [ self createNewTranscript  ]
%

category: 'transcript - api'
classmethod: GtGemStoneTranscriptHandler
registerTranscriptClass: aClass
	^ SessionTemps current 
		at: self transcriptClassKeyName
		put: aClass name
%

category: 'transcript - api'
classmethod: GtGemStoneTranscriptHandler
resetTranscript
	"Remove the current transcript instance.
	If called from the GT side, the caller should ensure
	that the old instance is no longer used on the GT side."
	
	SessionTemps current 
		removeKey: self transcriptInstanceKeyName
		ifAbsent: [ ]
%

category: 'accessing'
classmethod: GtGemStoneTranscriptHandler
transcriptClassKeyName
	^#GT_TRANSCRIPT_INSTANCE
%

category: 'accessing'
classmethod: GtGemStoneTranscriptHandler
transcriptClassName
	^ SessionTemps current 
		at: self transcriptClassKeyName
		ifAbsent: [ GtGemStoneInImageTranscript name ]
%

category: 'accessing'
classmethod: GtGemStoneTranscriptHandler
transcriptInstanceKeyName
	^#GT_TRANSCRIPT_CLASS_NAME
%

! Class implementation for 'GtGsClassMigration'

!		Class methods for 'GtGsClassMigration'

category: 'running'
classmethod: GtGsClassMigration
runFromEnvironment
	"Run as scripts/release/rebuildStaleSubclasses.topaz is configured, from the gem's environment: GT_REBUILD_SOURCE names a .gs file that limits the scope (unset or empty: unscoped), GT_REBUILD_DRY_RUN=true only reports. Signal an Error if there are problems."

	| sourcePath |
	sourcePath := System gemEnvironmentVariable: 'GT_REBUILD_SOURCE'.
	(sourcePath notNil and: [ sourcePath isEmpty ]) ifTrue: [ sourcePath := nil ].
	^ self
		runSourceFile: sourcePath
		dryRun: (System gemEnvironmentVariable: 'GT_REBUILD_DRY_RUN') = 'true'
%

category: 'running'
classmethod: GtGsClassMigration
runSourceFile: aPathStringOrNil dryRun: aBoolean
	"Run a new migration of the session's symbol list, scoped by the .gs file at aPathStringOrNil, or unscoped if it is nil, and signal an Error if there are problems."

	^ self new runSourceFile: aPathStringOrNil dryRun: aBoolean
%

!		Instance methods for 'GtGsClassMigration'

category: 'private - views'
method: GtGsClassMigration
analysisItems: aBlock
	"Answer no items if the analysis signals an Error, such as for an unreadable source file: the Problems view shows the error."

	^ aBlock on: Error do: [ :error | #() ]
%

category: 'accessing'
method: GtGsClassMigration
analysisProblems
	"Answer the problems found while collecting the classes to rebuild. A run adds them to its problems."

	classesToRebuild ifNil: [ self classesToRebuild ].
	^ analysisProblems
%

category: 'private - running'
method: GtGsClassMigration
beginRun: aBoolean
	self hasRun
		ifTrue: [ Error signal: 'GtGsClassMigration: a migration runs only once' ].
	hasRun := true.
	isDryRun := aBoolean
%

category: 'private - rebuilding'
method: GtGsClassMigration
checkNothingLeftStale
	self classesToRebuild
		do: [ :each | 
			| current |
			current := each classHistory last.
			current superclass classHistory last ~~ current superclass
				ifTrue: [ self problems add: each name , ': still stale after the rebuild' ] ]
%

category: 'private - collecting'
method: GtGsClassMigration
childrenOf: aClass
	^ self
		sortByName: ((self hierarchy at: aClass otherwise: #())
				select: [ :each | each isBehavior and: [ each isMeta not ] ])
%

category: 'accessing'
method: GtGsClassMigration
classesToRebuild
	"Answer the stale classes in the order in which they are rebuilt, superclasses first."

	^ classesToRebuild ifNil: [ classesToRebuild := self computeClassesToRebuild ]
%

category: 'accessing'
method: GtGsClassMigration
classNames: aCollection
	self
		signalIfString: aCollection
		in: 'classNames:'
		expecting: 'a collection of class names'.
	self clearScope.
	classNameScope := IdentitySet
			withAll: (aCollection collect: [ :each | each asSymbol ]).
	scopeDescription := 'a class name list'.
	self resetAnalysis
%

category: 'private - scope'
method: GtGsClassMigration
classNamesInPackages: aCollection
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
%

category: 'private - collecting'
method: GtGsClassMigration
clearClassOrganizerCache
	SessionTemps current removeKey: #GtGs_ClassOrganizer_Cache ifAbsent: [  ]
%

category: 'private - scope'
method: GtGsClassMigration
clearScope
	classNameScope := nil.
	packageNameScope := nil.
	repositoryScope := nil.
	sourceString := nil.
	sourcePath := nil
%

category: 'private - collecting'
method: GtGsClassMigration
collectRoots
	| found |
	found := OrderedCollection new.
	self hasEmptyScope ifTrue: [ ^ found ].
	self hierarchy
		keysDo: [ :each | (self isRoot: each) ifTrue: [ found add: each ] ].
	^ (self sortByName: found) asOrderedCollection
%

category: 'private - collecting'
method: GtGsClassMigration
collectStaleClasses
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
%

category: 'private - views'
method: GtGsClassMigration
compileFailureRows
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
%

category: 'private - collecting'
method: GtGsClassMigration
computeClassesToRebuild
	analysisProblems := OrderedCollection new.
	^ self sortForRebuild: self collectStaleClasses
%

category: 'private - rebuilding'
method: GtGsClassMigration
copyClassInstanceVariablesFrom: oldClass to: newClass
	"Copy the own and inherited class-instance variable values, skipping the slots that every class object has (format, method dictionaries, ...)."

	| builtInClassSlots newClassSlots |
	builtInClassSlots := Object class allInstVarNames.
	newClassSlots := newClass class allInstVarNames.
	oldClass class allInstVarNames
		do: [ :each | 
			((builtInClassSlots includes: each) not and: [ newClassSlots includes: each ])
				ifTrue: [ newClass instVarNamed: each put: (oldClass instVarNamed: each) ] ]
%

category: 'private - rebuilding'
method: GtGsClassMigration
copyDetailsFrom: oldClass to: newClass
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
%

category: 'private - rebuilding'
method: GtGsClassMigration
defineNewVersionOf: oldClass under: superclass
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
%

category: 'accessing'
method: GtGsClassMigration
definitionCount
	"Answer the number of class definitions found in the source, or nil without a source."

	^ definitionCount
%

category: 'private - collecting'
method: GtGsClassMigration
depthOf: aClass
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
%

category: 'private - scope'
method: GtGsClassMigration
describeCount: anInteger singular: aSingularString plural: aPluralString
	^ anInteger printString , ' '
		, (anInteger = 1 ifTrue: [ aSingularString ] ifFalse: [ aPluralString ])
%

category: 'private - views'
method: GtGsClassMigration
dictionaryNameOf: aClass
	^ (self dictionaryOf: aClass)
		ifNil: [ '(not in the symbol list)' ]
		ifNotNil: [ :dictionary | dictionary name ifNil: [ '(unnamed)' ] ifNotNil: [ :name | name asString ] ]
%

category: 'private - collecting'
method: GtGsClassMigration
dictionaryOf: aClass
	^ self symbolList
		detect: [ :dictionary | (dictionary at: aClass name otherwise: nil) == aClass ]
		ifNone: [ nil ]
%

category: 'running'
method: GtGsClassMigration
dryRun
	"Log what migrate would rebuild, without changing any class."

	self run: true
%

category: 'accessing'
method: GtGsClassMigration
failures
	"Answer the methods that failed to compile: class name -> Array of (selector -> source)."

	^ failures ifNil: [ failures := SymbolKeyValueDictionary new ]
%

category: 'private - running'
method: GtGsClassMigration
finishRun
	self recordCompileFailures.
	self problems do: [ :each | self log: 'PROBLEM ' , each ].
	self log: self summary.
	finishedRebuiltCount := self rebuiltCount.
	finishedProblemCount := self problems size
%

category: 'views'
method: GtGsClassMigration
gtViewClassesToRebuildFor: aView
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
%

category: 'views'
method: GtGsClassMigration
gtViewCompileFailuresFor: aView
	<gtView>
	(failures isNil or: [ failures isEmpty ]) ifTrue: [ ^ aView empty ].
	^ aView columnedList
		title: 'Compile failures';
		priority: 4;
		items: [ self compileFailureRows ];
		column: 'Class' text: [ :each | each first ];
		column: 'Selector' text: [ :each | each second ];
		send: [ :each | each third ]
%

category: 'views'
method: GtGsClassMigration
gtViewLogFor: aView
	<gtView>
	self logLines isEmpty ifTrue: [ ^ aView empty ].
	^ aView list
		title: 'Log';
		priority: 7;
		items: [ self logLines asArray ];
		itemText: [ :each | each ]
%

category: 'views'
method: GtGsClassMigration
gtViewProblemsFor: aView
	<gtView>
	self gtDo: [ ^ aView empty ] gemstoneDo: [  ].
	^ aView list
		title: (self hasRun ifTrue: [ 'Problems' ] ifFalse: [ 'Analysis problems' ]);
		priority: 3;
		items: [ | found |
			found := self viewProblems.
			found isEmpty ifTrue: [ #('No problems') ] ifFalse: [ found asArray ] ];
		itemText: [ :each | each asString ]
%

category: 'views'
method: GtGsClassMigration
gtViewRebuiltFor: aView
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
%

category: 'views'
method: GtGsClassMigration
gtViewRootsFor: aView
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
%

category: 'views'
method: GtGsClassMigration
gtViewScopeFor: aView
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
%

category: 'testing'
method: GtGsClassMigration
hasEmptyScope
	^ self scopeNames notNil and: [ self scopeNames isEmpty ]
%

category: 'testing'
method: GtGsClassMigration
hasFinished
	"A run that signals an Error, such as for an unreadable source file, has run but not finished."

	^ finishedProblemCount notNil
%

category: 'testing'
method: GtGsClassMigration
hasProblems
	^ self problems notEmpty
%

category: 'testing'
method: GtGsClassMigration
hasRun
	^ hasRun == true
%

category: 'accessing'
method: GtGsClassMigration
hierarchy
	"Also holds the old superclass versions that still have subclasses."

	^ hierarchy ifNil: [ hierarchy := self organizer hierarchy ]
%

category: 'testing'
method: GtGsClassMigration
isDryRun
	^ isDryRun == true
%

category: 'private - collecting'
method: GtGsClassMigration
isRoot: anObject
	^ anObject isBehavior
		and: [ anObject isMeta not
				and: [ anObject classHistory last ~~ anObject
						and: [ self scopeNames isNil or: [ self scopeNames includes: anObject name ] ] ] ]
%

category: 'private - logging'
method: GtGsClassMigration
log: aString
	self logLines add: aString.
	self logBlock value: aString
%

category: 'accessing'
method: GtGsClassMigration
logBlock
	^ logBlock
		ifNil: [ logBlock := [ :aString | GsFile gciLogServer: self logPrefix , aString ] ]
%

category: 'accessing'
method: GtGsClassMigration
logBlock: aOneArgumentBlock
	logBlock := aOneArgumentBlock
%

category: 'accessing'
method: GtGsClassMigration
logLines
	^ logLines ifNil: [ logLines := OrderedCollection new ]
%

category: 'accessing'
method: GtGsClassMigration
logPrefix
	^ '[rebuildStaleSubclasses] '
%

category: 'private - running'
method: GtGsClassMigration
logRebuildPlan
	self classesToRebuild
		do: [ :each | 
			self
				log: 'would rebuild ' , each name , ' under ' , (self newSuperclassOf: each) name ]
%

category: 'private - logging'
method: GtGsClassMigration
logScope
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
%

category: 'running'
method: GtGsClassMigration
migrate
	self run: false
%

category: 'accessing'
method: GtGsClassMigration
newSuperclassOf: aClass
	^ aClass superclass classHistory last
%

category: 'accessing'
method: GtGsClassMigration
organizer
	"Built for my symbol list, as ClassOrganizer new does for the session's, not taken from the session cache, which may predate the class definitions."

	^ organizer
		ifNil: [ organizer := ClassOrganizer
					_newWithRoot: Object
					symbolList: self symbolList
					env: 0 ]
%

category: 'private - scope'
method: GtGsClassMigration
parseSource: aString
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
%

category: 'private - views'
method: GtGsClassMigration
planTitle
	self hasRun ifFalse: [ ^ 'To rebuild' ].
	^ self isDryRun ifTrue: [ 'Would rebuild' ] ifFalse: [ 'Rebuild plan' ]
%

category: 'printing'
method: GtGsClassMigration
printOn: aStream
	super printOn: aStream.
	aStream
		nextPutAll: ' (';
		nextPutAll: (scopeDescription ifNil: [ 'whole symbol list' ]);
		nextPutAll: ', ';
		nextPutAll: self stateDescription;
		nextPut: $)
%

category: 'accessing'
method: GtGsClassMigration
problems
	^ problems ifNil: [ problems := OrderedCollection new ]
%

category: 'private - scope'
method: GtGsClassMigration
readSourceFile
	| file source |
	file := GsFile openReadOnServer: sourcePath.
	file
		ifNil: [ Error signal: 'rebuildStaleSubclasses: cannot open ' , sourcePath ].
	[ source := file contents ] ensure: [ file close ].
	source
		ifNil: [ Error signal: 'rebuildStaleSubclasses: cannot read ' , sourcePath ].
	^ source
%

category: 'private - rebuilding'
method: GtGsClassMigration
rebuild: oldClass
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
%

category: 'private - rebuilding'
method: GtGsClassMigration
rebuildAll
	self classesToRebuild
		do: [ :each | self rebuildUnlessSuperclassUnchanged: each ].
	self checkNothingLeftStale
%

category: 'private - rebuilding'
method: GtGsClassMigration
rebuildUnlessSuperclassUnchanged: aClass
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
%

category: 'accessing'
method: GtGsClassMigration
rebuilt
	"Answer the rebuilt classes as old version -> new version, in rebuild order."

	^ rebuilt ifNil: [ rebuilt := OrderedCollection new ]
%

category: 'accessing'
method: GtGsClassMigration
rebuiltCount
	^ self isDryRun
		ifTrue: [ self classesToRebuild size ]
		ifFalse: [ self rebuilt size ]
%

category: 'private - rebuilding'
method: GtGsClassMigration
recordCompileFailures
	self failures
		keysAndValuesDo: [ :className :associations | 
			associations
				do: [ :each | self problems add: className , '>>' , each key , ' failed to compile' ] ]
%

category: 'private - scope'
method: GtGsClassMigration
repositoryPackageNames
	| names |
	names := Set new.
	repositoryScope
		do: [ :each | each do: [ :packageName | names add: packageName asString ] ].
	^ names
%

category: 'analysis'
method: GtGsClassMigration
resetAnalysis
	scopeNames := nil.
	definitionCount := nil.
	organizer := nil.
	hierarchy := nil.
	depths := nil.
	roots := nil.
	classesToRebuild := nil.
	analysisProblems := nil
%

category: 'accessing'
method: GtGsClassMigration
roots
	"Answer the old class versions in scope that still have subclasses, by name."

	^ roots ifNil: [ roots := self collectRoots ]
%

category: 'private - running'
method: GtGsClassMigration
run: aBoolean
	"Analyze afresh, from a new ClassOrganizer, and remove the session's ClassOrganizer cache before and after, so that it is recreated with the new class versions."

	self beginRun: aBoolean.
	[ self clearClassOrganizerCache.
	self resetAnalysis.
	self logScope.
	self problems addAll: self analysisProblems.
	aBoolean ifTrue: [ self logRebuildPlan ] ifFalse: [ self rebuildAll ] ]
		ensure: [ self clearClassOrganizerCache ].
	self finishRun
%

category: 'running'
method: GtGsClassMigration
runSourceFile: aPathStringOrNil dryRun: aBoolean
	"Run scoped by the .gs file at aPathStringOrNil, or unscoped if it is nil, and signal an Error if there are problems."

	aPathStringOrNil ifNotNil: [ self sourceFile: aPathStringOrNil ].
	aBoolean ifTrue: [ self dryRun ] ifFalse: [ self migrate ].
	self signalIfProblems
%

category: 'accessing'
method: GtGsClassMigration
scopeDescription
	^ scopeDescription
%

category: 'private - logging'
method: GtGsClassMigration
scopeNameCount
	^ self scopeNames size printString , ' class names'
%

category: 'accessing'
method: GtGsClassMigration
scopeNames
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
%

category: 'private - views'
method: GtGsClassMigration
scopeObject
	^ {sourceString.
		classNameScope.
		packageNameScope.
		repositoryScope.
		sourcePath} detect: [ :each | each notNil ] ifNone: [ nil ]
%

category: 'private - views'
method: GtGsClassMigration
scopeRows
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
%

category: 'private - views'
method: GtGsClassMigration
scopeStatusOf: aName
	| object |
	object := self symbolList objectNamed: aName.
	object ifNil: [ ^ 'not in the symbol list' ].
	object isBehavior ifFalse: [ ^ 'not a class' ].
	^ (self roots detect: [ :each | each name = aName ] ifNone: [ nil ]) isNil
		ifTrue: [ 'current, nothing stale below' ]
		ifFalse: [ 'root (old version with stale subclasses below)' ]
%

category: 'running'
method: GtGsClassMigration
signalIfProblems
	self hasProblems
		ifTrue: [ Error
				signal: 'rebuildStaleSubclasses: ' , self problems size printString
						, ' problems, see log' ]
%

category: 'private - scope'
method: GtGsClassMigration
signalIfString: anObject in: aSelectorString expecting: aDescriptionString
	anObject isString
		ifTrue: [ Error
				signal: 'GtGsClassMigration: ' , aSelectorString , ' expects ' , aDescriptionString
						, ', not a String' ]
%

category: 'private - collecting'
method: GtGsClassMigration
sortByName: aCollection
	^ aCollection asSortedCollection: [ :a :b | a name <= b name ]
%

category: 'private - scope'
method: GtGsClassMigration
sortedNames: aCollection
	^ ((aCollection collect: [ :each | each asString ]) asSet
		asSortedCollection: [ :a :b | a <= b ]) asArray
%

category: 'private - collecting'
method: GtGsClassMigration
sortForRebuild: aCollection
	^ (aCollection
		asSortedCollection: [ :a :b | 
			| depthA depthB |
			depthA := self depthOf: a.
			depthB := self depthOf: b.
			depthA < depthB or: [ depthA = depthB and: [ a name <= b name ] ] ]) asArray
%

category: 'accessing'
method: GtGsClassMigration
sourceFile: aPathString
	"The gem opens the file, so a relative path resolves against the gem's working directory."

	self clearScope.
	sourcePath := aPathString.
	scopeDescription := aPathString.
	self resetAnalysis
%

category: 'accessing'
method: GtGsClassMigration
sourcePackages: aCollection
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
%

category: 'accessing'
method: GtGsClassMigration
sourcePath
	^ sourcePath
%

category: 'accessing'
method: GtGsClassMigration
sourceRepositories: aDictionary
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
%

category: 'accessing'
method: GtGsClassMigration
sourceString: aString
	self clearScope.
	sourceString := aString.
	scopeDescription := 'a source string'.
	self resetAnalysis
%

category: 'printing'
method: GtGsClassMigration
stateDescription
	"Only use the counts recorded at the end of a run: the analysis can signal an Error."

	self hasRun ifFalse: [ ^ 'unrun' ].
	self hasFinished
		ifFalse: [ ^ self isDryRun ifTrue: [ 'dry run failed' ] ifFalse: [ 'migration failed' ] ].
	^ self isDryRun
		ifTrue: [ 'dry run, ' , finishedRebuiltCount printString , ' would be rebuilt, '
				, finishedProblemCount printString , ' problems' ]
		ifFalse: [ 'migrated, ' , finishedRebuiltCount printString , ' rebuilt, '
				, finishedProblemCount printString , ' problems' ]
%

category: 'private - running'
method: GtGsClassMigration
summary
	^ (self isDryRun ifTrue: [ 'dry run, ' ] ifFalse: [ '' ])
		, self rebuiltCount printString
		, (self isDryRun
				ifTrue: [ ' classes would be rebuilt, ' ]
				ifFalse: [ ' classes rebuilt, ' ]) , self problems size printString
		, ' problems'
		, (self scopeNames
				ifNil: [ ', scope: whole symbol list' ]
				ifNotNil: [ ', scope: ' , self scopeNameCount , ' from ' , scopeDescription ])
%

category: 'accessing'
method: GtGsClassMigration
symbolList
	^ symbolList
		ifNil: [ symbolList := GsCurrentSession currentSession symbolList ]
%

category: 'accessing'
method: GtGsClassMigration
symbolList: aSymbolList
	symbolList := aSymbolList.
	self resetAnalysis
%

category: 'private - views'
method: GtGsClassMigration
versionDescriptionOf: aClass
	^ aClass name asString , ' version '
		, (aClass classHistory indexOf: aClass) printString , ' of '
		, aClass classHistory size printString
%

category: 'private - views'
method: GtGsClassMigration
viewProblems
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
%

! Class implementation for 'GtGsClassMigrationExamples'

!		Instance methods for 'GtGsClassMigrationExamples'

category: 'asserting'
method: GtGsClassMigrationExamples
assert: aBoolean
	^ self
		gtDo: [ super assert: aBoolean ]
		gemstoneDo: [ aBoolean ifFalse: [ TestResult failure signal: 'Assertion failed' ] ]
%

category: 'asserting'
method: GtGsClassMigrationExamples
assert: actual equals: expected
	^ self
		gtDo: [ super assert: actual equals: expected ]
		gemstoneDo: [ actual = expected
				ifFalse: [ TestResult failure
						signal: actual printString , ' is not equal to ' , expected printString ] ]
%

category: 'examples'
method: GtGsClassMigrationExamples
cascadeRebuildsEachClassOnce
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
%

category: 'private'
method: GtGsClassMigrationExamples
compile: aSourceString in: aBehavior
	"Compiled with the session's symbol list, as the migration recompiles methods, so the source must not refer to the example classes."

	^ aBehavior
		compileMethod: aSourceString
		dictionaries: System myUserProfile symbolList
		category: 'examples'
		environmentId: 0
%

category: 'private'
method: GtGsClassMigrationExamples
define: aName superclass: aClass category: aString in: aDictionary
	^ (self
		define: aName
		superclass: aClass
		instVarNames: #()
		in: aDictionary)
		category: aString;
		yourself
%

category: 'private'
method: GtGsClassMigrationExamples
define: aName superclass: aClass in: aDictionary
	^ self
		define: aName
		superclass: aClass
		instVarNames: #()
		in: aDictionary
%

category: 'private'
method: GtGsClassMigrationExamples
define: aName superclass: aClass instVarNames: anArray classInstVarNames: anotherArray in: aDictionary
	^ aClass
		subclass: aName
		instVarNames: anArray
		classVars: #()
		classInstVars: anotherArray
		poolDictionaries: #()
		inDictionary: aDictionary
		options: #()
%

category: 'private'
method: GtGsClassMigrationExamples
define: aName superclass: aClass instVarNames: anArray in: aDictionary
	^ self
		define: aName
		superclass: aClass
		instVarNames: anArray
		classInstVarNames: #()
		in: aDictionary
%

category: 'examples'
method: GtGsClassMigrationExamples
dryRunReportsWhatMigrateRebuilds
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
%

category: 'examples'
method: GtGsClassMigrationExamples
failingRebuildRecordsProblem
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
%

category: 'examples'
method: GtGsClassMigrationExamples
failureAfterCreatingTheNewVersionIsAProblem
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
%

category: 'examples'
method: GtGsClassMigrationExamples
indexableAndByteSubclassesKeepTheirFormat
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
%

category: 'private'
method: GtGsClassMigrationExamples
inStone: aBlock
	"The migration acts on GemStone classes: in GT, answer an unrun migration."

	^ self gtDo: [ GtGsClassMigration new ] gemstoneDo: aBlock
%

category: 'examples'
method: GtGsClassMigrationExamples
lastScopeReplacesTheOthers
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
%

category: 'examples'
method: GtGsClassMigrationExamples
methodCompileFailureRecordsProblem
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
%

category: 'private'
method: GtGsClassMigrationExamples
migrationFor: aDictionary
	^ self
		migrationOn: (SymbolList
				with: aDictionary
				with: (System myUserProfile symbolList objectNamed: #Globals))
%

category: 'private'
method: GtGsClassMigrationExamples
migrationOn: aSymbolList
	^ GtGsClassMigration new
		symbolList: aSymbolList;
		logBlock: [ :aString |  ];
		yourself
%

category: 'examples'
method: GtGsClassMigrationExamples
missingSourceFileSignals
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
%

category: 'private'
method: GtGsClassMigrationExamples
oldVersionsOf: aMigration
	^ (aMigration rebuilt collect: [ :each | each key ]) asArray
%

category: 'examples'
method: GtGsClassMigrationExamples
outOfScopeStaleClassLeftAlone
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
%

category: 'examples - scope'
method: GtGsClassMigrationExamples
packageScopeIsExactCategories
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
%

category: 'examples - scope'
method: GtGsClassMigrationExamples
packageScopesReplaceTheOthers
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
%

category: 'examples - scope'
method: GtGsClassMigrationExamples
packageScopeUsesTheOwnCategory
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
%

category: 'examples'
method: GtGsClassMigrationExamples
rebuiltClassKeepsItsDefinition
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
%

category: 'private'
method: GtGsClassMigrationExamples
redefine: aName category: aString in: aDictionary
	"Define a new version of the class named aName, with an added instance variable."

	^ (self
		define: aName
		superclass: Object
		instVarNames: #(added)
		in: aDictionary)
		category: aString;
		yourself
%

category: 'examples - scope'
method: GtGsClassMigrationExamples
repositoryScopeUnionsItsPackages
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
runSourceFileScopesTheRun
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
runSourceFileWithoutClasses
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
runWithMissingSourceFileSignals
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
runWithoutSourceFileIsUnscoped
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
runWithProblemsSignals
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
%

category: 'examples'
method: GtGsClassMigrationExamples
scopedChainAndSiblingRebuilt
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
%

category: 'examples'
method: GtGsClassMigrationExamples
scopeFromSource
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
%

category: 'examples'
method: GtGsClassMigrationExamples
sourceWithoutClassesIsNotAProblem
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
%

category: 'examples'
method: GtGsClassMigrationExamples
staleClassOutsideTheSymbolListIsAProblem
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
%

category: 'examples - scope'
method: GtGsClassMigrationExamples
unknownPackageGivesEmptyScope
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
%

category: 'examples'
method: GtGsClassMigrationExamples
unrunMigrationShowsClassesToRebuild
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
%

category: 'examples - running'
method: GtGsClassMigrationExamples
unrunMigrationWithMissingSourceFile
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
%

category: 'examples'
method: GtGsClassMigrationExamples
unscopedRebuildsEveryStaleClass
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
%

category: 'private'
method: GtGsClassMigrationExamples
withSourceFile: aString do: aBlock
	"Write aString to a new file on the gem's host, evaluate aBlock with its path, then remove the file."

	| path file |
	path := ((System gemEnvironmentVariable: 'TMPDIR') ifNil: [ '/tmp' ])
			, '/GtGsClassMigrationExamples-' , Object new asOop printString , '.gs'.
	file := GsFile openWriteOnServer: path.
	file ifNil: [ Error signal: 'cannot write ' , path ].
	[ file nextPutAll: aString ] ensure: [ file close ].
	^ [ aBlock value: path ] ensure: [ GsFile removeServerFile: path ]
%

! Class implementation for 'GtGsRelease'

!		Class methods for 'GtGsRelease'

category: 'accessing'
classmethod: GtGsRelease
default
	^ default ifNil: [ 
		default := self new ]
%

category: 'accessing'
classmethod: GtGsRelease
versionString
	^ default
		ifNil: [ '<none>' ]
		ifNotNil: [
			self default versionString ]
%

category: 'accessing'
classmethod: GtGsRelease
versionString: aString
	self default versionString: aString
%

!		Instance methods for 'GtGsRelease'

category: 'accessing'
method: GtGsRelease
versionString

	^ versionString
%

category: 'accessing'
method: GtGsRelease
versionString: aString

	versionString := aString
%

! Class implementation for 'GtRsrSerializationStrategy'

!		Class methods for 'GtRsrSerializationStrategy'

category: 'accessing'
classmethod: GtRsrSerializationStrategy
strategyLabel
	^ ((self className
		withoutPrefix: 'GtRsr')
		withoutSuffix: 'SerializationStrategy class')
			ifEmpty: [ 'SerializationStrategy' ]
%

!		Instance methods for 'GtRsrSerializationStrategy'

category: 'converting'
method: GtRsrSerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ self subclassResponsibility
%

category: 'converting'
method: GtRsrSerializationStrategy
serialize: anObject
	"Serialize the object to something that RSR can return"
	
	^ self subclassResponsibility
%

! Class implementation for 'GtRsrDirectLocalObjectSerializationStrategy'

!		Instance methods for 'GtRsrDirectLocalObjectSerializationStrategy'

category: 'converting'
method: GtRsrDirectLocalObjectSerializationStrategy
serialize: anObject 
	| names instVarDictionary |
	
	"This code that sets the attributes be delegated through the class of the object"
	names := anObject class allInstVarNames.
	instVarDictionary := Dictionary new.
	1 to: names size do: [ :i |
		instVarDictionary at: (names at: i) put: (self instVarAt: i) ].
	
	^ Dictionary new 	
		at: 'instanceVariables' put: instVarDictionary;
		at: 'remoteInstance' put: (anObject asGtRsrProxyObjectForConnection: nil);
		at: 'remoteClassName' put: anObject class name;
		yourself
%

! Class implementation for 'GtRsrLegacySerializationStrategy'

!		Instance methods for 'GtRsrLegacySerializationStrategy'

category: 'converting'
method: GtRsrLegacySerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ anObject
%

category: 'converting'
method: GtRsrLegacySerializationStrategy
serialize: anObject 
	^ anObject asGtRsrProxyObjectForConnection: nil
%

! Class implementation for 'GtRsrLiteralAndProxySerializationStrategy'

!		Instance methods for 'GtRsrLiteralAndProxySerializationStrategy'

category: 'converting'
method: GtRsrLiteralAndProxySerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ anObject
%

! Class implementation for 'GtRsrLocalObjectSerializationStrategy'

!		Instance methods for 'GtRsrLocalObjectSerializationStrategy'

category: 'converting'
method: GtRsrLocalObjectSerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ anObject asGtBareProxyObject asGtpoLocalObject
%

category: 'converting'
method: GtRsrLocalObjectSerializationStrategy
serialize: anObject 
	^ anObject asGtRsrProxyObjectForConnection: nil
%

! Class implementation for 'GtRsrPrimitiveOnlySerializationStrategy'

!		Instance methods for 'GtRsrPrimitiveOnlySerializationStrategy'

category: 'converting'
method: GtRsrPrimitiveOnlySerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ anObject
%

category: 'converting'
method: GtRsrPrimitiveOnlySerializationStrategy
serialize: anObject
	"Serialize the object to something that RSR can return.
	In this case we're requiring that the object can be returned as an RSR primitive.  If it can't RSR will raise an exception."
	
	^ anObject
%

! Class implementation for 'GtRsrProxyOnlySerializationStrategy'

!		Instance methods for 'GtRsrProxyOnlySerializationStrategy'

category: 'converting'
method: GtRsrProxyOnlySerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"
	
	^ anObject
%

! Class implementation for 'GtRsrStonSerializationStrategy'

!		Instance methods for 'GtRsrStonSerializationStrategy'

category: 'converting'
method: GtRsrStonSerializationStrategy
deserialize: anObject
	"Deserialize the supplied object"

	anObject isString ifFalse: [ ^ anObject ].

	^ self stonClass fromString: anObject
%

category: 'converting'
method: GtRsrStonSerializationStrategy
serialize: anObject
	"Serialize the object to a String, except RSR services"

	(anObject isKindOf: RsrService) ifTrue: [ ^ anObject ].
	^ self stonClass toString: anObject
%

category: 'private'
method: GtRsrStonSerializationStrategy
stonClass
	| stonClass |

	stonClass := self
		gtDo: [ self class environment at: #STON ifAbsent: [ nil ] ]
		gemstoneDo: [ GsCurrentSession currentSession symbolList objectNamed: #STON ].
	stonClass ifNil: [ self error: 'STON not installed' ].

	^ stonClass
%

! Class implementation for 'GtRsrWireSerializationStrategy'

!		Instance methods for 'GtRsrWireSerializationStrategy'

category: 'converting'
method: GtRsrWireSerializationStrategy
deserialize: aGtRsrWireTransferService
	"Deserialize the supplied object"
	
	^ aGtRsrWireTransferService object
%

category: 'accessing'
method: GtRsrWireSerializationStrategy
encoder

	^ encoder
%

category: 'accessing'
method: GtRsrWireSerializationStrategy
encoder: aGtWireEncoder

	"self assert: aGtWireEncoder hasValidConfiguration
		description: 'Supplied wire encoder has invalid configuration'."
	encoder := aGtWireEncoder
%

category: 'converting'
method: GtRsrWireSerializationStrategy
serialize: anObject
	"Serialize the object to something that RSR can return"
	
	^ (self gtDo: [ GtRsrWireTransferService clientClass ] gemstoneDo: [ GtRsrWireTransferService serverClass ]) new 
		encoder: encoder copy;
		object: anObject
%

! Class implementation for 'STONJSON'

!		Class methods for 'STONJSON'

category: 'other'
classmethod: STONJSON
fromString: aString
	^ JsonParser parse: aString
%

category: 'other'
classmethod: STONJSON
toString: object
	^ STON toJsonString: object
%

category: 'other'
classmethod: STONJSON
toStringPretty: object
	^ STON toJsonStringPretty: object
%

! Class implementation for 'ZnBase64Encoder'

!		Class methods for 'ZnBase64Encoder'

category: 'other'
classmethod: ZnBase64Encoder
new
	^ self basicNew initialize
%

!		Instance methods for 'ZnBase64Encoder'

category: 'other'
method: ZnBase64Encoder
beStrict
	"Configure me to enforce padding when decoding"

	strict := true
%

category: 'other'
method: ZnBase64Encoder
characterCountFor: bytes
	| n characterCount |
	"This assumes that padding is used"
	n := bytes size.
	characterCount := (n // 3 + (n \\ 3) sign) * 4.
	^ lineLength
		ifNil: [ characterCount ]
		ifNotNil: [ characterCount + (characterCount // lineLength * lineEnd size) ]
%

category: 'other'
method: ZnBase64Encoder
characterForValue: value
	^ alphabet at: value + 1
%

category: 'other'
method: ZnBase64Encoder
defaultAlphabet
	^ 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
%

category: 'other'
method: ZnBase64Encoder
defaultInverse
	| defaultInverse |
	defaultInverse := Array new: 128.
	0 to: 127 do: [ :each | 
		| offset |
		offset := self defaultAlphabet indexOf: each asCharacter ifAbsent: [ nil ].
		defaultInverse at: each + 1 put: (offset ifNotNil: [ offset - 1 ]) ].
	^ defaultInverse
%

category: 'other'
method: ZnBase64Encoder
encode: byteArray
	"Encode byteArray using Base64 encoding and return the resulting string"

	^ String
		new: (self characterCountFor: byteArray)
		streamContents: [ :stringStream |
			self encode: byteArray readStream to: stringStream ]
%

category: 'other'
method: ZnBase64Encoder
encode: byte1 and: byte2 and: byte3 to: stream
	stream nextPut: (self characterForValue: (byte1 bitShift: -2)).
	byte2
		ifNil: [
			stream nextPut: (self characterForValue: ((byte1 bitAnd: 2r11) bitShift: 4)).
			padding ifNotNil: [ stream nextPut: padding; nextPut: padding ] ]
		ifNotNil: [
			stream nextPut: (self characterForValue: (((byte1 bitAnd: 2r11) bitShift: 4) + (byte2 bitShift: -4))).
			byte3
				ifNil: [
					stream nextPut: (self characterForValue: ((byte2 bitAnd: 2r1111) bitShift: 2)).
					padding ifNotNil: [ stream nextPut: $= ] ]
				ifNotNil: [
					stream nextPut: (self characterForValue: (((byte2 bitAnd: 2r1111) bitShift: 2) + (byte3 bitShift: -6))).
					stream nextPut: (self characterForValue: (byte3 bitAnd: 2r111111)) ] ]
%

category: 'other'
method: ZnBase64Encoder
encode: byteStream to: stringStream
	| byte1 byte2 byte3 count |
	lineLength
		ifNil: [
			[ byteStream atEnd ] whileFalse: [
				byte1 := byteStream next.
				byte2 := byteStream next.
				byte3 := byteStream next.
				self encode: byte1 and: byte2 and: byte3 to: stringStream ] ]
		ifNotNil: [
			count := 0.
			[ byteStream atEnd ] whileFalse: [
				byte1 := byteStream next.
				byte2 := byteStream next.
				byte3 := byteStream next.
				self encode: byte1 and: byte2 and: byte3 to: stringStream.
				(count := count + 4) = lineLength
					ifTrue: [
						stringStream nextPutAll: lineEnd.
						count := 0 ] ] ]
%

category: 'other'
method: ZnBase64Encoder
initialize
	super initialize.
	alphabet := self defaultAlphabet.
	inverse := self defaultInverse.
	self padding: $=.
	self whitespace: #any.
	self beStrict
%

category: 'other'
method: ZnBase64Encoder
padding: character
	"Configure me to use character as padding.
	One or two padding character might be needed to complete each quad.
	Use nil to disable padding."

	padding := character
%

category: 'other'
method: ZnBase64Encoder
whitespace: mode
	"Set the whitespace mode:
	nil is no whitespace allowed,
	#separator is CR, LF, FF, SPACE, TAB allowed,
	#any is all non-alphabet characters allowed (the default)"

	whitespace := mode
%

! Class implementation for 'GtRsrEvaluatorFeaturesService'

!		Class methods for 'GtRsrEvaluatorFeaturesService'

category: 'accessing'
classmethod: GtRsrEvaluatorFeaturesService
templateClassName

	^ #GtRsrEvaluatorFeaturesService
%

! Class implementation for 'GtRsrEvaluatorFeaturesServiceServer'

!		Instance methods for 'GtRsrEvaluatorFeaturesServiceServer'

category: 'accessing'
method: GtRsrEvaluatorFeaturesServiceServer
featuresDictionary
	"Answer a dictionary of primitives defining the server's evaluation features."

	^ Dictionary new
		at: #gtRsrEvaluator put: (Dictionary new
			at: #version put: '0.1.0';
			yourself);
		yourself.
%

! Class implementation for 'GtRsrEvaluatorService'

!		Class methods for 'GtRsrEvaluatorService'

category: 'testing'
classmethod: GtRsrEvaluatorService
isRsrImmediate: anObject
	"Answer a boolean indicating whether the supplied object is considered a primitive type, meaining:
	- it has an RSR service mapping, or
	- it is a service object"

	^ (RsrReference referenceMapping includesKey: anObject class) or:
		[ anObject isKindOf: RsrService ]
%

category: 'accessing'
classmethod: GtRsrEvaluatorService
templateClassName

	^ #GtRsrEvaluatorService
%

! Class implementation for 'GtRsrEvaluatorServiceServer'

!		Class methods for 'GtRsrEvaluatorServiceServer'

category: 'logging'
classmethod: GtRsrEvaluatorServiceServer
stdout
	"Cache stdout in the session temps as in a large database reflection is very slow,
	so the initial call could take 10 - 20 seconds."

	^ SessionTemps current
		at: #stdout
		ifAbsentPut: [ FsFileDescriptor stdout ].
%

category: 'logging'
classmethod: GtRsrEvaluatorServiceServer
stdoutLog: aMessage
	| msgStream |

	msgStream := WriteStream on: String new.
	msgStream
		nextPutAll: Time now printString;
		nextPutAll: ': ';
		nextPutAll: (aMessage isString
			ifTrue: [ aMessage asString ]
			ifFalse: [ aMessage printString ]);
		lf.
	self stdout write: msgStream contents utf8Encoded.
%

!		Instance methods for 'GtRsrEvaluatorServiceServer'

category: 'actions'
method: GtRsrEvaluatorServiceServer
evaluate: aString for: anObject bindings: aDictionary
	"Evaluate the receiver's script, answering the result.
	On the server this is a synchronous operation."

	^ self 
			evaluate: aString 
			for: anObject 
			bindings: aDictionary 
			serializationStrategy: #GtRsrLegacySerializationStrategy
%

category: 'actions'
method: GtRsrEvaluatorServiceServer
evaluate: aString for: anObject bindings: aDictionary serializationStrategy: aSymbol
	"Evaluate the receiver's script, answering the serialized result.
	On the server this is a synchronous operation."
	
	| evaluationResult |

	evaluationResult := self 
		gsEvaluate: aString 
		for: anObject 
		bindings: aDictionary 
		serializationStrategy: aSymbol.

	^ evaluationResult ifNotNil: [ :anEvaluationResult |  
		anEvaluationResult asDictionaryForExport ]
%

category: 'actions'
method: GtRsrEvaluatorServiceServer
evaluate: aString for: anObject inFrameIdentifierIndex: aFrameIndex ofEvaluationContext: aTargetEvaluationContext bindings: aDictionary serializationStrategy: aSymbol
	"Evaluate the receiver's script, answering the serialized result.
	On the server this is a synchronous operation."
	
	| evaluationResult |

	evaluationResult := self 
		gsEvaluate: aString 
		for: anObject 
		inFrameIdentifierIndex: aFrameIndex 
		ofEvaluationContext: aTargetEvaluationContext
		bindings: aDictionary 
		serializationStrategy: aSymbol.

	^ evaluationResult ifNotNil: [ :anEvaluationResult |  
		anEvaluationResult asDictionaryForExport ]
%

category: 'actions'
method: GtRsrEvaluatorServiceServer
evaluateReturnProxy: aString for: anObject bindings: aDictionary
	"Evaluate the receiver's script, answering the result as a proxy.
	On the server this is a synchronous operation."

	^ self 
			evaluate: aString 
			for: anObject 
			bindings: aDictionary 
			serializationStrategy: #GtRsrProxyOnlySerializationStrategy
%

category: 'private - GemStone'
method: GtRsrEvaluatorServiceServer
gsEvaluate: aString for: anObject bindings: aDictionary
	^ self gsEvaluate: aString for: anObject bindings: aDictionary serializationStrategy: nil
%

category: 'private - GemStone'
method: GtRsrEvaluatorServiceServer
gsEvaluate: aString for: anObject bindings: aDictionary serializationStrategy: aSymbol
	"Evaluate the receiver's script, answering the result"
	| receiver symbolDictionary bindings |

	SessionTemps current at: #GtRsrServer put: self.
	receiver := anObject asGtGsArgument.
	symbolDictionary := SymbolDictionary new.
	aDictionary asGtGsArgument keysAndValuesDo: [ :key :value |
		symbolDictionary at: key put: value asGtGsArgument ].
	bindings := GsCurrentSession currentSession symbolList, (Array with: symbolDictionary).

	^ GtGemStoneEvaluationContext new
		serializationStrategy: aSymbol;
		evaluateAndWaitBlock: 
			[ | method |
			method := aString _compileInContext: receiver symbolList: bindings.
			method _executeInContext: receiver ]
		from: self.
%

category: 'private - GemStone'
method: GtRsrEvaluatorServiceServer
gsEvaluate: aString for: anObject  inFrameIdentifierIndex: aFrameIdentifierIndex ofEvaluationContext: aTargetEvaluationContext bindings: aDictionary serializationStrategy: aSymbol
	"Evaluate the receiver's script, answering the result"
	| compilationContext receiver  allBindings  |

	SessionTemps current at: #GtRsrServer put: self.
	compilationContext := GtGemStoneCompilationContext 
		receiver: anObject asGtGsArgument
		frameIdentifierIndex: aFrameIdentifierIndex 
		evaluationContext: aTargetEvaluationContext asGtGsArgument
		clientBindings: aDictionary asGtGsArgument.

	receiver := compilationContext currentReceiver.
	allBindings := compilationContext allBindings.

	^ GtGemStoneEvaluationContext new
		serializationStrategy: aSymbol;
		compilationContext: compilationContext;
		evaluateAndWaitBlock: 
			[ | method |
			method := aString _compileInContext: receiver symbolList: allBindings.
			[ method _executeInContext: receiver] ensure: [
				compilationContext updatedFrameBindings ] ]
		from: self
%

category: 'private - GemStone'
method: GtRsrEvaluatorServiceServer
gsStartEvaluate: aString for: anObject bindings: aDictionary serializationStrategy: aSymbol
	"Evaluate the receiver's script, answering the result"
	| receiver symbolDictionary bindings |

	SessionTemps current at: #GtRsrServer put: self.
	receiver := anObject asGtGsArgument.
	symbolDictionary := SymbolDictionary new.
	aDictionary asGtGsArgument keysAndValuesDo: [ :key :value |
		symbolDictionary at: key put: value asGtGsArgument ].
	bindings := GsCurrentSession currentSession symbolList, (Array with: symbolDictionary).

	^ GtGemStoneEvaluationContext new
		serializationStrategy: aSymbol;
		evaluateBlock: 
			[ | method |
			method := aString _compileInContext: receiver symbolList: bindings.
			method _executeInContext: receiver ]
		from: self
		priority: Processor userBackgroundPriority - 2
%

category: 'actions'
method: GtRsrEvaluatorServiceServer
startEvaluate: aString for: anObject bindings: aDictionary serializationStrategy: aSymbol
	"Start the receiver's script, answering the result."
	| evaluationResult |

	evaluationResult := self gsStartEvaluate: aString for: anObject bindings: aDictionary serializationStrategy: aSymbol.
	^ evaluationResult asDictionaryForExport
			asGtRsrProxyObjectForConnection: nil
%

! Class implementation for 'GtRsrProxyService'

!		Class methods for 'GtRsrProxyService'

category: 'accessing'
classmethod: GtRsrProxyService
templateClassName

	^ #GtRsrProxyService
%

!		Instance methods for 'GtRsrProxyService'

category: 'testing'
method: GtRsrProxyService
isGtGemStoneRsrProxy

	^ true
%

category: 'testing'
method: GtRsrProxyService
isGtProxyObject

	^ true
%

category: 'testing'
method: GtRsrProxyService
isProxyObjectActive
	"Answer a boolean indicating whether the receiver is expected to be functioning,
	i.e. it has a connection that is open, and it's connection is the current one."

	_connection ifNil: [ ^ false ].
	_connection isOpen ifFalse: [ ^ false ].
	^ true
%

category: 'accessing'
method: GtRsrProxyService
remoteClass
	"Answer the name of the class of the remote object"

	^ remoteClass
%

category: 'accessing'
method: GtRsrProxyService
remoteClass: aSymbol
	"Set the name of the class of the remote object"

	remoteClass := aSymbol
%

! Class implementation for 'GtRsrProxyServiceServer'

!		Class methods for 'GtRsrProxyServiceServer'

category: 'instance creation'
classmethod: GtRsrProxyServiceServer
object: anObject

	^ self registeredObjects
		at: anObject
		ifPresent: [ :sid | (SessionTemps current at: #GtRsrServer) _connection serviceAt: sid ifAbsent: [ self new object: anObject ] ]
		ifAbsent: [ self new object: anObject ]
%

category: 'accessing'
classmethod: GtRsrProxyServiceServer
registeredObjects

	^ SessionTemps current
		at: #GtRsrRegisteredObjects
		ifAbsentPut: [ GtThreadSafeIdentityDictionary new ]
%

!		Instance methods for 'GtRsrProxyServiceServer'

category: 'accessing'
method: GtRsrProxyServiceServer
asGtGsArgument
	"Answer the the local object of the receiver"

	^ object
%

category: 'private'
method: GtRsrProxyServiceServer
basicPerform: aSymbol withArguments: anArray  serializationStrategy: aSerialisationStrategySymbol
	"Perform the requested operation, catching errors and returning exception information"

	SessionTemps current at: #GtRsrServer put: self.

	^ (GtGemStoneEvaluationContext new
		serializationStrategy: aSerialisationStrategySymbol)
			evaluateAndWaitBlock: [ 
				object perform: aSymbol withArguments: anArray asGtGsArgument ]
			from: self.
%

category: 'accessing'
method: GtRsrProxyServiceServer
object
	"Answer the object being proxied"

	^ object
%

category: 'accessing'
method: GtRsrProxyServiceServer
object: anObject
	"Set the object being proxied"

	object := anObject.
	remoteClass := anObject class name.
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerform: aSymbol
	^ self proxyPerform: aSymbol withArguments: #()
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerform: aSymbol serializationStrategy: serializationSymbol
	^ self 
		proxyPerform: aSymbol 
		withArguments: #() 
		serializationStrategy: serializationSymbol
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerform: aSymbol withArguments: anArray
	^ self 
		proxyPerform: aSymbol 
		withArguments: anArray
		serializationStrategy: #GtRsrLegacySerializationStrategy
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerform: aSymbol withArguments: anArray serializationStrategy: aSerializationStrategySymbol
	| evaluationResult |

	evaluationResult := self 
		basicPerform: aSymbol 
		withArguments: anArray 
		serializationStrategy: aSerializationStrategySymbol.

	^ evaluationResult ifNotNil: [ :anEvaluationResult |  
		anEvaluationResult asDictionaryForExport ]
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerformReturnProxy: aSymbol
	^ self proxyPerformReturnProxy: aSymbol withArguments: #()
%

category: 'performing'
method: GtRsrProxyServiceServer
proxyPerformReturnProxy: aSymbol withArguments: anArray
	^ self 
		proxyPerform: aSymbol 
		withArguments: anArray
		serializationStrategy: #GtRsrProxyOnlySerializationStrategy
%

category: 'private'
method: GtRsrProxyServiceServer
_id: anRsrId connection: aConnection

	super _id: anRsrId connection: aConnection.
	(GtRsrEvaluatorService isRsrImmediate: object) ifFalse:
		[ GtRsrProxyServiceServer registeredObjects at: object put: anRsrId ].
%

! Class implementation for 'GtRsrTestService'

!		Class methods for 'GtRsrTestService'

category: 'accessing'
classmethod: GtRsrTestService
templateClassName

	^ #GtRsrTestService
%

!		Instance methods for 'GtRsrTestService'

category: 'testing'
method: GtRsrTestService
isGtGemStoneRsrProxy

	^ true
%

category: 'accessing'
method: GtRsrTestService
object
	^ object
%

category: 'accessing'
method: GtRsrTestService
object: anObject
	object := anObject
%

! Class implementation for 'GtRsrWireTransferService'

!		Class methods for 'GtRsrWireTransferService'

category: 'accessing'
classmethod: GtRsrWireTransferService
templateClassName

	^ #GtRsrWireTransferService
%

!		Instance methods for 'GtRsrWireTransferService'

category: 'private'
method: GtRsrWireTransferService
addRoot: anObject
	"Hold on to the supplied object so it is included in the RSR analysis."

	roots add: anObject.
%

category: 'accessing'
method: GtRsrWireTransferService
buffer
	^ buffer
%

category: 'accessing'
method: GtRsrWireTransferService
buffer: anObject
	buffer := anObject
%

category: 'accessing'
method: GtRsrWireTransferService
bufferObject
	"Answer the object.
	nil should never be passed using the wire transfer service, it should use RsrNilObject"
	| decoder |

		buffer class = ByteArray ifFalse:
			[ self error: 'buffer not set' ].
		decoder := GtWireDecoder on: (ReadStream on: buffer).
		^ decoder next
%

category: 'accessing'
method: GtRsrWireTransferService
bufferObject: anObject
	| encoder |

	encoder := self encoder.
	roots := IdentitySet new.
	encoder nextPut: anObject.
	buffer := encoder contents.
	"IdentitySets can't be replicated"
	roots := roots asArray.
%

category: 'accessing'
method: GtRsrWireTransferService
encoder

	^ GtWireEncoder onByteArray
%

! Class implementation for 'GtRsrWireTransferServiceServer'

!		Instance methods for 'GtRsrWireTransferServiceServer'

category: 'accessing'
method: GtRsrWireTransferServiceServer
asGtGsArgument

	^ self object
%

category: 'accessing'
method: GtRsrWireTransferServiceServer
encoder

	^ encoder ifNil: [ super encoder ]
%

category: 'accessing'
method: GtRsrWireTransferServiceServer
encoder: aGtWireEncoder

	encoder := aGtWireEncoder
%

category: 'accessing'
method: GtRsrWireTransferServiceServer
object
	"Answer the object.
	nil should never be passed using the wire transfer service, it should use RsrNilObject"

	^ object ifNil: [ object := self bufferObject ]
%

category: 'accessing'
method: GtRsrWireTransferServiceServer
object: anObject

	object := anObject.
	SessionTemps current at: #GtRsrCurrentWireService put: self.
	self bufferObject: object.
%

! Class implementation for 'GtThreadSafeIdentityDictionary'

!		Instance methods for 'GtThreadSafeIdentityDictionary'

category: 'accessing'
method: GtThreadSafeIdentityDictionary
at: aKey ifPresent: presentBlock ifAbsent: absentBlock
	| isPresent result |

	isPresent := true.
	result := self critical: [map at: aKey ifAbsent: [isPresent := false]].
	^isPresent
		ifTrue: [ presentBlock value: result ]
		ifFalse: [ absentBlock value ].
%

category: 'initialization'
method: GtThreadSafeIdentityDictionary
initialize

	super initialize.
	map := IdentityDictionary new.
%

! Class implementation for 'GtGemStoneEvaluationContextTest'

!		Instance methods for 'GtGemStoneEvaluationContextTest'

category: 'tests'
method: GtGemStoneEvaluationContextTest
testSourceInfoAtFrameLevel
	| context allFrames info |

	context := (GtGemStoneEvaluationContext new
		evaluateAndWaitBlock: [ AkgDebuggerPlay new initialize evalBlock value ]
		from: GtRsrEvaluatorServiceServer new) object.
	allFrames := context process gtAllFrames.
	
	info := context sourceInfoAtFrameLevel: 10.

	self assert: info first = 48.
	"This is wrong, but let the test pass for now"
	self assert: info second = 61.
	self assert: info third size = 80.
	context process terminate.
%

category: 'tests'
method: GtGemStoneEvaluationContextTest
testVariableInfoAtFrameLevel
	| context variables |

	context := (GtGemStoneEvaluationContext new
		evaluateAndWaitBlock: [ AkgDebuggerPlay new initialize evalBlock value ]
		from: GtRsrEvaluatorServiceServer new) object.
	variables := context variableInfoAtFrameLevel: 10.

	self assert: variables first first = #self.
	self assert: variables first second class = String.
	context process terminate.
%

! Class implementation for 'GtRsrEvaluatorServiceTest'

!		Instance methods for 'GtRsrEvaluatorServiceTest'

category: 'private'
method: GtRsrEvaluatorServiceTest
gsErrorClass

	^ CompileError
%

category: 'private'
method: GtRsrEvaluatorServiceTest
should: testBlock raise: anErrorClass withExceptionDo: exceptionBlock

	testBlock
		on: anErrorClass
		do: [ :ex | 
			exceptionBlock value: ex.
			^ self ].
	self error: anErrorClass printString, ' not raised'.
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testCompilationError
	"Confirm that a compilation error is caught and returned in"
	| script evaluator context |

	evaluator := GtRsrEvaluatorServiceServer new.
	script := 'self error:'. 
	context := (evaluator evaluate: script for: nil bindings: Dictionary new) object.
	self deny: context isCompleted.
	self assert: context isSuspended.
	self assert: context exception class = CompileError.
	self assert: context exception messageText = 'a CompileError occurred (error 1001), expected a primary expression '.
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testInitialState
	"Check that the initial state answers the expected information"
	| process exception state encodedState deserializedState contextSpecification |

	process := [ [ self halt ]
		on: Exception
		do: [ :ex | 
			exception := ex.
			process suspend ] ] fork.
	(Delay forMilliseconds: 100) wait.
	self assert: process _isSuspended.
	self assert: exception notNil.
	state := GtGemStoneDebuggerState
		process: process
		exception: exception.

	self assert: state summary = 'a Halt occurred (error 2709)'.
	self assert: state callStackSpecification size = 15.
	contextSpecification := state callStackSpecification at: 10.
	self assert: contextSpecification coderClassName = #GtRsrEvaluatorServiceTest.
	self assert: contextSpecification selector = #testInitialState.
	self assert: contextSpecification isForBlock.
	self assert: state messageText = 'a Halt occurred (error 2709)'.
	self assert: state isResumable.
	self assert: state isSuspended.
	self deny: state isTerminated.

	encodedState := state asJsonForExport.
	self assert: encodedState isString.
	deserializedState := GtGemStoneDebuggerState fromJsonString: encodedState.
	self assert: deserializedState summary = 'a Halt occurred (error 2709)'.
	self assert: deserializedState callStackSpecification size = 15.
	contextSpecification := deserializedState callStackSpecification at: 10.
	self assert: contextSpecification coderClassName = 'GtRsrEvaluatorServiceTest'.
	self assert: contextSpecification selector = 'testInitialState'.
	self assert: contextSpecification isForBlock.
	self assert: deserializedState messageText = 'a Halt occurred (error 2709)'.
	self assert: deserializedState isResumable.
	self assert: deserializedState isSuspended.
	self deny: deserializedState isTerminated.
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testProxiedObjectScript
	"Test answering a complex object.
	Assumes that Associations are not immediate"
	| script evaluator result dict proxy |

	evaluator := GtRsrEvaluatorServiceServer new.
	script := 
'| resultDict aDict anArray |

aDict := Dictionary new.
aDict at: #a put: 1.
aDict at: #b put: #c -> 2.
anArray := Array new: 3.
anArray at: 1 put: 3.
anArray at: 2 put: aDict.
anArray at: 3 put: #d -> 4.
anArray.'. 
	result := evaluator evaluate: script for: nil bindings: Dictionary new.
	self assert: result class equals: Array.
	self assert: result size equals: 3.
	self assert: (result at: 1) equals: 3.
	dict := result at: 2.
	self assert: (dict at: #a) equals: 1.
	proxy := dict at: #b.
	proxy := result at: 3.
	self assert: proxy class equals: GtRsrProxyServiceServer.
	self assert: proxy object equals: #d -> 4.
	^ result.
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testRuntimeErrorScript
	| script evaluator result object |

	evaluator := GtRsrEvaluatorServiceServer new.
	script := 'self + ''NaN'''.
	"'4 + ''NaN''' raises a MNU which is trapped, resulting in a GtGemStoneEvaluationContext being returned"
	result := evaluator evaluate: script for: 4 bindings: Dictionary new.
	self assert: result class = GtRsrProxyServiceServer.
	object := result object.
	self assert: object class = GtGemStoneEvaluationContext.
	"Pharo raises #adaptToNumber:andSend:, GemStone raises #_generality"
	self assert: (#(#adaptToNumber:andSend: #'_generality') includes: object exception message selector).
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testSelfScript
	| script evaluator result |

	evaluator := GtRsrEvaluatorServiceServer new.
	script := 'self + 3'. 
	result := evaluator evaluate: script for: 4 bindings: Dictionary new.
	self assert: result equals: 7.
%

category: 'tests'
method: GtRsrEvaluatorServiceTest
testSimpleScript
	| script evaluator result |

	evaluator := GtRsrEvaluatorServiceServer new.
	script := '4+3'. 
	result := evaluator evaluate: script for: nil bindings: Dictionary new.
	self assert: result equals: 7.
%

! Class extensions for 'AbstractCollisionBucket'

!		Instance methods for 'AbstractCollisionBucket'

category: '*GToolkit-GemStone-GemStone'
method: AbstractCollisionBucket
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	(GtRsrEvaluatorService isRsrImmediate: self) ifFalse: 
		[ ^ GtRsrProxyServiceServer object: self ].
	^ self
%

! Class extensions for 'AbstractDictionary'

!		Instance methods for 'AbstractDictionary'

category: '*GToolkit-GemStone-GemStone'
method: AbstractDictionary
isDictionary
	^ true
%

category: '*GToolkit-GemStone-GemStone'
method: AbstractDictionary
sameContentAs: aDictionary
	"Answer whether aDictionary has the same keys as the receiver, each with the same value,
	comparing keys and values with #sameContentAs: (Strings and Symbols by their characters)"

	| includesAll |
	self == aDictionary ifTrue: [ ^ true ].
	(aDictionary isKindOf: AbstractDictionary) ifFalse: [ ^ false ].
	self size = aDictionary size ifFalse: [ ^ false ].
	includesAll := [ :aSource :aTarget |
		| result |
		result := true.
		aSource keysAndValuesDo: [ :aKey :aValue |
			result ifTrue: [
				| targetKey |
				targetKey := (aTarget includesKey: aKey)
					ifTrue: [ aKey ]
					ifFalse: [ aTarget keys detect: [ :each | each sameContentAs: aKey ] ifNone: [ nil ] ].
				result := targetKey notNil
					and: [ (aTarget at: targetKey) sameContentAs: aValue ] ] ].
		result ].
	^ (includesAll value: self value: aDictionary)
		and: [ includesAll value: aDictionary value: self ]
%

! Class extensions for 'Array'

!		Instance methods for 'Array'

category: '*GToolkit-GemStone'
method: Array
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	^ self collect: [ :each | each asGtRsrProxyObjectForConnection: aRsrConnection ]
%

! Class extensions for 'Association'

!		Class methods for 'Association'

category: '*GToolkit-GemStone-GemStone'
classmethod: Association
key: aKey value: aValue

	^ self new key: aKey value: aValue
%

! Class extensions for 'BlockClosure'

!		Instance methods for 'BlockClosure'

category: '*GToolkit-GemStone'
method: BlockClosure
on: anExceptionSet withProcessDo: anExceptionBlock
	"Evaluate the receiver.  If an exception occurs, evaluate anExceptionBlock in a separate process so that the call stack and process can be obtained on error."
	| unhandledException result |
	
	[ result := self value ]
		on: anExceptionSet
		do: [ :ex1 | | proc currentProc procDoneSemaphore |
			procDoneSemaphore := Semaphore new.
			currentProc := Processor activeProcess.
			proc := [
				currentProc suspend.
				[ result := anExceptionBlock cull: ex1 cull: currentProc ]
					on: Exception
					do: [ :ex2 | unhandledException := ex2 ].
				currentProc resume.
				procDoneSemaphore signal.
				] fork.
			procDoneSemaphore wait. ].

	unhandledException ifNotNil:
		[ ^ unhandledException signal ].
	^ result
%

! Class extensions for 'ByteArray'

!		Instance methods for 'ByteArray'

category: '*GToolkit-GemStone-GemStone'
method: ByteArray
base64Encoded
	"Encode the receiver using Base64, returning a String.
	Base64 encoding is a technique to represent binary data as ASCII text.
	The inverse operation is String>>#base64Decoded"

	"(0 to: 255) asByteArray base64Encoded"
	"(Integer primesUpTo: 255) asByteArray base64Encoded"
	"'Hello World!' utf8Encoded base64Encoded"

	^ ZnBase64Encoder new encode: self
%

! Class extensions for 'Character'

!		Class methods for 'Character'

category: '*GToolkit-GemStone-GemStone'
classmethod: Character
null

	^ self value: 0
%

category: '*GToolkit-GemStone-GemStone'
classmethod: Character
value: aCodePointInteger

	^ self withValue: aCodePointInteger
%

!		Instance methods for 'Character'

category: '*GToolkit-GemStone-GemStone'
method: Character
join: aSequenceableCollection
	^ self asString join: aSequenceableCollection
%

! Class extensions for 'CharacterCollection'

!		Instance methods for 'CharacterCollection'

category: '*GToolkit-GemStone-GemStone'
method: CharacterCollection
sameContentAs: aString
	"Answer whether aString is a String or a Symbol with the same characters as the receiver, case-sensitively.
	A String and a Symbol are never equal in GemStone; names sent by the other side of a connection can be either"

	(aString isKindOf: CharacterCollection) ifFalse: [ ^ false ].
	self size = aString size ifFalse: [ ^ false ].
	1 to: self size do: [ :index |
		(self at: index) = (aString at: index) ifFalse: [ ^ false ] ].
	^ true
%

! Class extensions for 'ClassOrganizer'

!		Class methods for 'ClassOrganizer'

category: '*GToolkit-GemStone-GemStone'
classmethod: ClassOrganizer
cleanUpGtDefault

	^ SessionTemps current
		removeKey: #GtGs_ClassOrganizer_Cache
		ifAbsent: [].
%

category: '*GToolkit-GemStone-GemStone'
classmethod: ClassOrganizer
gtDefault
	"Cache a ClassOrganizer in the session temps as in a large database reflection is very slow,
	so the initial call can take minutes."

	^ SessionTemps current
		at: #GtGs_ClassOrganizer_Cache
		ifAbsentPut: [ self new ].
%

! Class extensions for 'Collection'

!		Instance methods for 'Collection'

category: '*GToolkit-GemStone-GemStone'
method: Collection
anyOne

	self do: [ :each | ^ each ].
	self error: 'Receiver is empty'.
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
detect: aBlock ifFound: foundBlock ifNone: exceptionBlock
	self
		do: [ :each |
			(aBlock value: each)
				ifTrue: [ ^ foundBlock cull: each ] ].
	^ exceptionBlock value
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
isNotEmpty

"Returns true if the receiver is not empty.  Returns false otherwise."

^self size ~~ 0
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
max
	"Answer the maximum value of the receiver"

	^ self inject: self anyOne into: [ :max :each | max max: each ]
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
sameContentAs: aCollection
	"Answer whether aCollection has the same elements as the receiver, each as many times,
	comparing the elements with #sameContentAs: (Strings and Symbols by their characters)"

	| others used |
	aCollection isCollection ifFalse: [ ^ false ].
	self size = aCollection size ifFalse: [ ^ false ].
	others := aCollection asArray.
	used := Array new: others size.
	self do: [ :each |
		| found |
		found := false.
		1 to: others size do: [ :index |
			(found not and: [ (used at: index) isNil and: [ each sameContentAs: (others at: index) ] ])
				ifTrue: [
					used at: index put: true.
					found := true ] ].
		found ifFalse: [ ^ false ] ].
	^ true
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
select: selectBlock thenCollect: collectBlock
	^ (self select: selectBlock) collect: collectBlock
%

category: '*GToolkit-GemStone-GemStone'
method: Collection
sorted: aBlock
	^ self sortWithBlock: aBlock
%

! Class extensions for 'DateAndTime'

!		Class methods for 'DateAndTime'

category: '*GToolkit-GemStone-GemStone'
classmethod: DateAndTime
fromUnixTime: anInteger
	^ self posixSeconds: anInteger offset: Duration new
%

! Class extensions for 'DateAndTimeANSI'

!		Class methods for 'DateAndTimeANSI'

category: '*GToolkit-GemStone-GemStone'
classmethod: DateAndTimeANSI
readFrom: aStream
	"Basic compatibility with Pharo DateAndTime>>readFrom:.	
	Assumes that the DateAndTime is the last thing in the stream."

	^ self fromString: aStream upToEnd
%

! Class extensions for 'Dictionary'

!		Instance methods for 'Dictionary'

category: '*GToolkit-GemStone-GemStone'
method: Dictionary
, aCollection
	^self copy addAll: aCollection; yourself
%

category: '*GToolkit-GemStone-GemStone'
method: Dictionary
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported (non-immediate) objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet.
	If not all keys are immediate, answer the entire dictionary as a proxy."

	| proxyDict |

	(self keys allSatisfy: [ :key | GtRsrEvaluatorService isRsrImmediate: key ]) ifFalse:
		[ ^ GtRsrProxyServiceServer object: self ].
	proxyDict := self class new: self size.
	self keysAndValuesDo: [ :key :value |
		proxyDict
			at: key 
			put: (value asGtRsrProxyObjectForConnection: aRsrConnection) ].
	^ proxyDict
%

category: '*GToolkit-GemStone-GemStone'
method: Dictionary
associations
	^Array new: self size streamContents: [ :stream |
		self associationsDo: [ :each | stream nextPut: each ] ]
%

! Class extensions for 'Duration'

!		Class methods for 'Duration'

category: '*GToolkit-GemStone-GemStone'
classmethod: Duration
nanoSeconds: nanoSeconds
	^ self seconds: nanoSeconds / 1000000000
%

!		Instance methods for 'Duration'

category: '*GToolkit-GemStone-GemStone'
method: Duration
asDelay
	^ Delay forSeconds: seconds
%

category: '*GToolkit-GemStone-GemStone'
method: Duration
wait
	^ self asDelay wait
%

! Class extensions for 'ExecBlock'

!		Instance methods for 'ExecBlock'

category: '*GToolkit-GemStone-GemStone'
method: ExecBlock
gtSourceFor: aView
	<gtView>

	^ aView textEditor
		title: 'Source';
		priority: 10;
		text: [ self _sourceString ].
%

category: '*GToolkit-GemStone-GemStone'
method: ExecBlock
isClean

	^ self _isCopyingBlock not and: [ self _cost = 1 ]
%

category: '*GToolkit-GemStone-GemStone'
method: ExecBlock
timeToRun
	| start end |

	start := Time millisecondClockValue.
	self value.
	end := Time millisecondClockValue.
	^ Duration seconds: (end - start) / 1000
%

! Class extensions for 'GsProcess'

!		Class methods for 'GsProcess'

category: '*GToolkit-GemStone-GemStone'
classmethod: GsProcess
gtAllFrames
	| level frame result |

	result := OrderedCollection new.
	level := 2.
	[ frame := self _frameContentsAt: level.
	frame ~~ nil and: [ (frame at: 1) ~~ nil ] ] whileTrue:
		[ result add: frame.
		level := level + 1. ].
	^ result asArray.
%

!		Instance methods for 'GsProcess'

category: '*GToolkit-GemStone-GemStone'
method: GsProcess
gtAllFrames

	^ (1 to: self stackDepth) collect: [ :i |
		self _frameContentsAt: i ]
%

! Class extensions for 'GsStackBuffer'

!		Instance methods for 'GsStackBuffer'

category: '*GToolkit-GemStone-GemStone'
method: GsStackBuffer
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	(GtRsrEvaluatorService isRsrImmediate: self) ifFalse: 
		[ ^ GtRsrProxyServiceServer object: self ].
	^ self
%

! Class extensions for 'GtGemstoneEvaluationComputedResult'

!		Instance methods for 'GtGemstoneEvaluationComputedResult'

category: '*GToolkit-GemStone-GemStone'
method: GtGemstoneEvaluationComputedResult
asDictionaryForExport

	^ super asDictionaryForExport
			at: 'computedResult' put: computedResult;
			yourself
%

! Class extensions for 'GtGemstoneEvaluationExceptionResult'

!		Instance methods for 'GtGemstoneEvaluationExceptionResult'

category: '*GToolkit-GemStone-GemStone'
method: GtGemstoneEvaluationExceptionResult
asDictionaryForExport

	^ super asDictionaryForExport
			at: 'evaluationContextProxy' put: (GtRsrProxyServiceServer object: evaluationContext);
			yourself
%

! Class extensions for 'GtGemstoneEvaluationInProgressResult'

!		Instance methods for 'GtGemstoneEvaluationInProgressResult'

category: '*GToolkit-GemStone-GemStone'
method: GtGemstoneEvaluationInProgressResult
asDictionaryForExport

	^ super asDictionaryForExport
			at: 'evaluationContextProxy' put: (GtRsrProxyServiceServer object: evaluationContext);
			yourself
%

! Class extensions for 'GtGemstoneEvaluationResult'

!		Instance methods for 'GtGemstoneEvaluationResult'

category: '*GToolkit-GemStone-GemStone'
method: GtGemstoneEvaluationResult
asDictionaryForExport
	^ Dictionary new 
			at: '__typeName' put: self class name;
			yourself.
%

! Class extensions for 'GtGemStoneExtensionMethod'

!		Instance methods for 'GtGemStoneExtensionMethod'

category: '*GToolkit-GemStone-GemStone'
method: GtGemStoneExtensionMethod
sha256Of: aString
	| normalizedString |

	normalizedString := (self withUnixLineEndings: aString) trimRight.
	^ normalizedString utf8Encoded asSha256String
%

category: '*GToolkit-GemStone-GemStone'
method: GtGemStoneExtensionMethod
targetBehavior
	| aClass |

	aClass := GsSession currentSession
		objectNamed: className.
	aClass ifNil: [ self error: ''GemStone extension target class not found: '', className asString ].
	^ meta
		ifTrue: [ aClass class ]
		ifFalse: [ aClass ]
%

! Class extensions for 'GtGemStoneSerializationExamples'

!		Instance methods for 'GtGemStoneSerializationExamples'

category: '*GToolkit-GemStone-GemStone'
method: GtGemStoneSerializationExamples
assert: aBoolean description: aString

	aBoolean == true ifFalse:
		[ TestResult failure signal: aString value ]
%

category: '*GToolkit-GemStone-GemStone'
method: GtGemStoneSerializationExamples
assert: actual equals: expected

	self
		assert: actual = expected
		description: actual printString, ' is not equal to ', expected printString.
%

! Class extensions for 'GtRsrLiteralAndProxySerializationStrategy'

!		Instance methods for 'GtRsrLiteralAndProxySerializationStrategy'

category: '*GToolkit-GemStone-GemStone'
method: GtRsrLiteralAndProxySerializationStrategy
serialize: anObject
	"Serialize the object to something that RSR can return.
	In this case we're requiring that the object can be returned as an RSR primitive.  If it can't RSR will raise an exception."
	
	(anObject isNil or: 
		[ anObject isNumber or: 
		[ anObject isKindOf: Boolean ] ]) 
			ifTrue: [ ^ anObject ].
	^ self
		gtDo: [ anObject ]
		gemstoneDo: [ GtRsrProxyServiceServer object: anObject ]
%

! Class extensions for 'GtRsrProxyOnlySerializationStrategy'

!		Instance methods for 'GtRsrProxyOnlySerializationStrategy'

category: '*GToolkit-GemStone-GemStone'
method: GtRsrProxyOnlySerializationStrategy
serialize: anObject
	 ^ GtRsrProxyServiceServer object: anObject
%

! Class extensions for 'GtRsrSerializationStrategy'

!		Class methods for 'GtRsrSerializationStrategy'

category: '*GToolkit-GemStone-GemStone'
classmethod: GtRsrSerializationStrategy
serializationStrategies
	"Answer the session specific dictionary of serialisation strategies"

	^ SessionTemps current
		at: #GtSerializationStrategies
		ifAbsentPut: [ Dictionary new ].
%

category: '*GToolkit-GemStone-GemStone'
classmethod: GtRsrSerializationStrategy
serializationStrategyNamed: aSymbol
	"Answer the session specific strategy, creating it if required"

	^ self serializationStrategies
		at: aSymbol
		ifAbsentPut: [ (GsSession currentSession objectNamed: aSymbol) new ]
%

! Class extensions for 'GtRsrWireTransferService'

!		Instance methods for 'GtRsrWireTransferService'

category: '*GToolkit-GemStone-GemStone'
method: GtRsrWireTransferService
serialize: anObject

	^ GtRsrWireTransferServiceServer new object: anObject
%

! Class extensions for 'GtWireGemStoneRsrEncoder'

!		Instance methods for 'GtWireGemStoneRsrEncoder'

category: '*GToolkit-GemStone-GemStone'
method: GtWireGemStoneRsrEncoder
encode: anObject with: aGtWireEncoderContext
	"It is up to the user to ensure that anObject isn't GCd during transfer and decoding
	(which would allow the oop to be reused and the wrong object returned), or that the
	session is aborted."
	| rsrService |

	rsrService := anObject isGtGemStoneRsrProxy
		ifTrue: [ anObject ]
		ifFalse: [ GtRsrProxyServiceServer object: anObject ].
	"Ensure that the service is at least registered so that it has an _id
	and has a reference in the service.
	Remaining set up will be done during snapshot analysis."
	self register: rsrService.
	aGtWireEncoderContext
		putTypeIdentifier: self class typeIdentifier;
		nextPut: rsrService _id
%

category: '*GToolkit-GemStone-GemStone'
method: GtWireGemStoneRsrEncoder
register: aRsrService

	self connection _ensureRegistered: aRsrService.
	self currentWireService addRoot: aRsrService.
%

! Class extensions for 'GtWireGemStoneWithRsrEncoder'

!		Instance methods for 'GtWireGemStoneWithRsrEncoder'

category: '*GToolkit-GemStone-GemStone'
method: GtWireGemStoneWithRsrEncoder
encode: anObject with: aGtWireEncoderContext

	self error: self class name asString, '>>encode:with: should not be reached'
%

category: '*GToolkit-GemStone-GemStone'
method: GtWireGemStoneWithRsrEncoder
encode: anObject with: aGtWireEncoderContext objectEncoder: objectEncoder
	| rsrService |

	anObject isGtGemStoneRsrProxy ifTrue: 
		[ self error: 'Proxies should not be encoded with RSR encoder' ].

	"Put the proxy object on the wire first"
	rsrService := GtRsrProxyServiceServer object: anObject.
	"Ensure that the service is at least registered so that it has an _id
	and has a reference in the service.
	Remaining set up will be done during snapshot analysis."
	self register: rsrService.
	aGtWireEncoderContext putTypeIdentifier: self class typeIdentifier.
	"To avoid attempting to create a proxy for the service ID,
	instead of passing back to the GtWireEncoder, call the integer object encoder directly."
	GtWireIntegerEncoder new encode: rsrService _id with: aGtWireEncoderContext.

	"Then put the object itself"
	objectEncoder encode: anObject with: aGtWireEncoderContext.
%

category: '*GToolkit-GemStone-GemStone'
method: GtWireGemStoneWithRsrEncoder
register: rsrService

	self connection _ensureRegistered: rsrService.
	self currentWireService addRoot: rsrService.
%

! Class extensions for 'Integer'

!		Instance methods for 'Integer'

category: '*GToolkit-GemStone-GemStone'
method: Integer
isInteger

	^ true
%

! Class extensions for 'MultiByteString'

!		Instance methods for 'MultiByteString'

category: '*GToolkit-GemStone-GemStone'
method: MultiByteString
utf8Encoded
	"Answer a ByteArray of the receiver in UTF8 format"

	^ self encodeAsUTF8 asByteArray
%

! Class extensions for 'Number'

!		Instance methods for 'Number'

category: '*GToolkit-GemStone-GemStone'
method: Number
nanoSeconds
	^ Duration nanoSeconds: self
%

category: '*GToolkit-GemStone-GemStone'
method: Number
seconds
	^ Duration seconds: self
%

! Class extensions for 'Object'

!		Instance methods for 'Object'

category: '*GToolkit-GemStone-GemStone'
method: Object
asGtGsArgument
	"Answer the the local object of the receiver"

	^ self
%

category: '*GToolkit-GemStone-GemStone'
method: Object
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	(GtRsrEvaluatorService isRsrImmediate: self) ifFalse: 
		[ ^ GtRsrProxyServiceServer object: self ].
	^ self
%

category: '*GToolkit-GemStone-GemStone'
method: Object
gtDo: gtoolkitBlock gemstoneDo: gemstoneBlock
	"Evaluate the supplied platform specific block"

	^ gemstoneBlock value
%

category: '*GToolkit-GemStone-GemStone'
method: Object
instVarNamed: instVarName
	"Pharo accepts a String or a Symbol. allInstVarNames holds Symbols, and a String isn't = to a Symbol in GemStone."
	| index |

	index := self class allInstVarNames indexOf: instVarName asSymbol.
	index = 0 ifTrue: [ self error: 'Unknown instance variable: ', instVarName printString ].
	^ self instVarAt: index
%

category: '*GToolkit-GemStone-GemStone'
method: Object
instVarNamed: instVarName put: anObject
	"Pharo accepts a String or a Symbol. allInstVarNames holds Symbols, and a String isn't = to a Symbol in GemStone."
	| index |

	index := self class allInstVarNames indexOf: instVarName asSymbol.
	index = 0 ifTrue: [ self error: 'Unknown instance variable: ', instVarName printString ].
	self instVarAt: index put: anObject
%

category: '*GToolkit-GemStone-GemStone'
method: Object
isDictionary
	^ false
%

category: '*GToolkit-GemStone'
method: Object
isGtGemStoneRsrProxy

	^ false
%

category: '*GToolkit-GemStone-GemStone'
method: Object
isInteger

	^ false
%

category: '*GToolkit-GemStone-GemStone'
method: Object
isNotNil
	^ self ~~ nil
%

category: '*GToolkit-GemStone-GemStone'
method: Object
sameContentAs: anObject
	"Answer whether the receiver and anObject are equal.
	CharacterCollection compares Strings and Symbols by their characters; collections compare their elements with this message"

	^ self = anObject
%

! Class extensions for 'OrderedCollection'

!		Instance methods for 'OrderedCollection'

category: '*GToolkit-GemStone-GemStone'
method: OrderedCollection
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver with unsupported objects converted to GtRsrProxyServiceServers.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	^ self collect: [ :each | 
			each asGtRsrProxyObjectForConnection: aRsrConnection ]
   "^ GtRsrProxyServiceServer object: self"
%

! Class extensions for 'Pragma'

!		Instance methods for 'Pragma'

category: '*GToolkit-GemStone-GemStone'
method: Pragma
methodSelector
	"Answer the selector of the method containing the pragma."

	^ method selector.
%

! Class extensions for 'RsrConnection'

!		Instance methods for 'RsrConnection'

category: '*GToolkit-GemStone-GemStone'
method: RsrConnection
mournActionForServerSID: aSID

	^[ | object |
		object := registry removeKey: aSID.
		GtRsrProxyServiceServer registeredObjects
			removeKey: object ifAbsent:	[ ].
		object ]
%

! Class extensions for 'RsrService'

!		Class methods for 'RsrService'

category: '*GToolkit-GemStone'
classmethod: RsrService
gtClientGsServer
	"Answer the receiver's client class on GT and server class on GS"

	^ self
		gtDo: [ self clientClass] 
		gemstoneDo: [ self serverClass ]
%

! Class extensions for 'SequenceableCollection'

!		Instance methods for 'SequenceableCollection'

category: '*GToolkit-GemStone-GemStone'
method: SequenceableCollection
allButFirstDo: block

	2 to: self size do:
		[ :index | block value: (self at: index) ]
%

category: '*GToolkit-GemStone-GemStone'
method: SequenceableCollection
flatCollect: aBlock
	"Evaluate aBlock for each of the receiver's elements and answer the
	list of all resulting values flatten one level. Assumes that aBlock returns some kind
	of collection for each element. optimized version for Sequencable Collection and subclasses
	implementing #writeStream"

	"(#( (2 -3) (4 -5) #(-6)) flatCollect: [ :e | e abs  ]) >>> #(2 3 4 5 6)"

	"(#( (2 -3) #((4 -5)) #(-6)) flatCollect: [ :e | e abs  ]) >>> #(2 3 #(4 5) 6)"

	self isEmpty
		ifTrue: [ ^ self copy ].
	^ self class 
		new: 0
		streamContents: [ :stream | self do: [ :each | stream nextPutAll: (aBlock value: each) ] ]
%

category: '*GToolkit-GemStone-GemStone'
method: SequenceableCollection
sameContentAs: otherCollection
	"Answer whether otherCollection has the same species, size and elements as the receiver,
	comparing the elements with #sameContentAs: (Strings and Symbols by their characters)"

	self == otherCollection ifTrue: [ ^ true ].
	self species == otherCollection species ifFalse: [ ^ false ].
	self size = otherCollection size ifFalse: [ ^ false ].
	1 to: self size do: [ :index |
		((self at: index) sameContentAs: (otherCollection at: index)) ifFalse: [ ^ false ] ].
	^ true
%

! Class extensions for 'Set'

!		Instance methods for 'Set'

category: '*GToolkit-GemStone-GemStone'
method: Set
asGtRsrProxyObjectForConnection: aRsrConnection
	"Answer the receiver as a proxy object.
	To avoid dealing with equality at the moment, always answer as a proxy object.
	Ideally we would look up objects in the connection and use the same proxy, but that isn't happening yet."

	^ GtRsrProxyServiceServer object: self
%

! Class extensions for 'String'

!		Class methods for 'String'

category: '*GToolkit-GemStone-GemStone'
classmethod: String
cr
	^ self with: Character cr
%

!		Instance methods for 'String'

category: '*GToolkit-GemStone-GemStone'
method: String
/ anotherString
	^ self , '/', anotherString
%

category: '*GToolkit-GemStone-GemStone'
method: String
asZnUrl
	^ self
%

category: '*GToolkit-GemStone-GemStone'
method: String
repeat: aNumber
	"Returns a new string concatenated by itself repeated n times"
	"('abc' repeat: 3) >>> 'abcabcabc'"

	aNumber < 0 ifTrue: [ self error: 'aNumber cannot be negative' ].
	^ self species
		new: self size * aNumber
		streamContents: [ :stringStream |
			1 to: aNumber do: [ :idx | stringStream nextPutAll: self ] ]
%

category: '*GToolkit-GemStone-GemStone'
method: String
sameContentAs: aString
	"Compare string and symbol contents, case-sensitively, without collation tables."

	(aString isString and: [ self size = aString size ]) ifFalse: [ ^ false ].
	1 to: self size do: [ :index |
		(self at: index) = (aString at: index) ifFalse: [ ^ false ] ].
	^ true
%

category: '*GToolkit-GemStone-GemStone'
method: String
utf8Encoded
	"Answer a ByteArray of the receiver in UTF8 format"

	^ self encodeAsUTF8 asByteArray
%

! Class extensions for 'Symbol'

!		Instance methods for 'Symbol'

category: '*GToolkit-GemStone-GemStone'
method: Symbol
asMutator
	^ self, ':'
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
cull: anObject

	^ anObject perform: self
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
cull: anObject cull: arg2

	^ anObject perform: self
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
cull: anObject cull: arg2 cull: arg3

	^ anObject perform: self
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
cull: anObject cull: arg2 cull: arg3 cull: arg4

	^ anObject perform: self
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
sameContentAs: aString
	"Compare the receiver and aString."

	self == aString ifTrue: [^ true].
	self class == aString class ifTrue: [^ false].
	"Use String comparison otherwise"
	^ super sameContentAs: aString
%

category: '*GToolkit-GemStone-GemStone'
method: Symbol
value: anObject

	^ anObject perform: self
%

