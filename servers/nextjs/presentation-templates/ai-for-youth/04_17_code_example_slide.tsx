import React from 'react';
import * as z from "zod";
import intelLogo from './branding/intel-digital-readiness-logo.png';
import IntelFonts from './branding/IntelFonts';

export const layoutId = 'ai-for-youth-code-example-slide';
export const layoutName = 'AI For Youth Code Example';
export const layoutDescription = 'A slide with transition theme background, section heading, code title, and formatted code block with syntax highlighting area. This is an educational content slide for teaching programming concepts with code examples. Use for: Code demonstrations, syntax examples, programming tutorials, implementation examples, coding lessons.';

export const Schema = z.object({
    title: z.string().min(3).max(50).default('Building a Simple Neural Network').meta({
        description: "Main title of the slide",
    }),
    codeDescription: z.string().min(10).max(200).default('This Python code demonstrates how to create a basic neural network using TensorFlow/Keras').meta({
        description: "Brief description of what the code does",
    }),
    codeBlock: z.string().min(20).max(800).default(`import tensorflow as tf
from tensorflow import keras

# Define a simple neural network
model = keras.Sequential([
    keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    keras.layers.Dropout(0.2),
    keras.layers.Dense(10, activation='softmax')
])

# Compile the model
model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])`).meta({
        description: "Code example to display",
    }),
});

type SchemaType = z.infer<typeof Schema>;

const SlideComponent = ({ data }: { data: Partial<SchemaType> }) => {
    return (
        <>
            <IntelFonts />
            <div 
                className="w-full rounded-sm max-w-[1280px] shadow-lg max-h-[720px] aspect-video bg-white relative z-20 mx-auto overflow-hidden"
            >
                {/* Red Border Frame - 48px only on right and bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#C81326]"></div>
                <div className="absolute top-0 bottom-0 right-0 w-12 bg-[#C81326]"></div>

                {/* Content */}
                <div className="h-full flex flex-col p-12 lg:p-16 pr-20 pb-20">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="font-intel-light text-5xl font-bold text-[#C81326] leading-tight">
                            {data?.title || 'Building a Simple Neural Network'}
                        </h1>
                        <div className="w-24 h-1 bg-[#FF5662] mt-4"></div>
                    </div>

                    {/* Code Description */}
                    <div className="mb-4">
                        <p className="font-intel-regular text-base text-gray-700 leading-relaxed">
                            {data?.codeDescription || 'This Python code demonstrates how to create a basic neural network using TensorFlow/Keras'}
                        </p>
                    </div>

                    {/* Code Block */}
                    <div className="flex-1 bg-gray-900 rounded-lg p-6 overflow-auto shadow-lg">
                        <pre className="text-sm leading-relaxed">
                            <code className="text-gray-100 font-mono">
                                {data?.codeBlock || `import tensorflow as tf
from tensorflow import keras

# Define a simple neural network
model = keras.Sequential([
    keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    keras.layers.Dropout(0.2),
    keras.layers.Dense(10, activation='softmax')
])

# Compile the model
model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])`}
                            </code>
                        </pre>
                    </div>
                </div>
                
                {/* Logo - Inside bottom red strip, before the pink square */}
                <div 
                    className="absolute bottom-0 right-12 h-12 flex items-center justify-center pr-2"
                    style={{ zIndex: 10 }}
                >
                    <img 
                        src={typeof intelLogo === 'string' ? intelLogo : intelLogo.src} 
                        alt="Intel Logo" 
                        className="h-10 w-auto object-contain"
                    />
                </div>

                {/* Pink Square - Bottom Right Corner (48px x 48px) */}
                <div 
                    className="absolute bottom-0 right-0 w-12 h-12"
                    style={{ background: '#FF5662', zIndex: 5 }}
                />
            </div>
        </>
    );
};

export default SlideComponent;
