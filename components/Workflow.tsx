import React from 'react';
import { PencilSquareIcon, SparklesIcon, WrenchScrewdriverIcon, DocumentTextIcon } from './Icons';

interface WorkflowProps {
    currentStep: number;
}

const workflowSteps = [
    { title: 'Feedback', Icon: PencilSquareIcon },
    { title: 'Analysis', Icon: SparklesIcon },
    { title: 'Upgrades', Icon: WrenchScrewdriverIcon },
    { title: 'Offer', Icon: DocumentTextIcon },
];

const WorkflowStep: React.FC<{
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    title: string;
    stepNumber: number;
    isCompleted: boolean;
    isActive: boolean;
}> = ({ Icon, title, stepNumber, isCompleted, isActive }) => {

    const getStepClasses = () => {
        if (isCompleted) {
            return 'bg-solar-brown text-white';
        }
        if (isActive) {
            return 'bg-solar-gold text-solar-brown ring-2 ring-offset-4 ring-offset-solar-green-light ring-solar-gold animate-pulse';
        }
        return 'bg-white/60 border-2 border-solar-brown/30 text-solar-brown/60';
    };

    return (
        <div className="flex flex-col items-center text-center w-24">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${getStepClasses()}`}>
                <Icon className="w-8 h-8" />
            </div>
            <p className={`mt-2 font-bold text-sm transition-colors duration-300 ${isActive || isCompleted ? 'text-solar-brown' : 'text-solar-brown/60'}`}>
                {title}
            </p>
        </div>
    );
};

export const Workflow: React.FC<WorkflowProps> = ({ currentStep }) => {
    return (
        <div className="flex items-center justify-center space-x-2 md:space-x-4">
            {workflowSteps.map((step, index) => {
                const stepNumber = index + 1;
                const isCompleted = currentStep > stepNumber;
                return (
                    <React.Fragment key={step.title}>
                        <WorkflowStep
                            Icon={step.Icon}
                            title={step.title}
                            stepNumber={stepNumber}
                            isActive={currentStep === stepNumber}
                            isCompleted={isCompleted}
                        />
                        {index < workflowSteps.length - 1 && (
                            <div className={`flex-1 max-w-12 h-1 rounded-full transition-colors duration-500 ${isCompleted ? 'bg-solar-brown' : 'bg-solar-brown/20'}`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};