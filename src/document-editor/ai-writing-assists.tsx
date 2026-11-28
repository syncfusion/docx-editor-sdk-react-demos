import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { updateAISampleSection } from '../common/sample-base';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
/* custom code start*/
/* custom code end*/

export class WritingAssist extends SampleBase<{}, {}> {
     componentDidMount() {
          updateAISampleSection(); 
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <img src={'src/document-editor/images/writing-assist.gif'} width='100%' alt="Showcase writing assist Gif" height='100%'></img>
                </div>
                <div id="action-description">
                    <p>
                        The Writing Assist feature is designed to generate new content based on user-provided ideas or prompts,
                        seamlessly integrating the content into the document editor.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        The Writing Assist feature is designed to generate new content based on user-provided ideas or prompts,
                        seamlessly integrating the content into the document editor. This tool, available in the React
                        Document Editor, assists users in expanding their ideas by generating relevant text, ensuring a smooth writing
                        process. Simply provide an idea or topic, and the Writing Assist will suggest content that can be directly
                        inserted into your document.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <p><strong>Content Generation:</strong> Writing Assist takes user input, such as a brief idea or keyword, and
                        generates new content that aligns with the theme. This feature aids in content creation, helping users develop
                        their thoughts into fully-formed paragraphs or sections within the document.</p>

                    <p><strong>Idea Expansion:</strong> Users can rely on Writing Assist to expand on initial concepts, offering
                        detailed elaborations or additional perspectives that can enhance the quality of the writing. It is ideal for
                        overcoming writer’s block and ensuring comprehensive coverage of a topic.</p>

                    <p><strong>Seamless Insertion:</strong> Once the content is generated, it can be effortlessly inserted into the
                        document at the cursor's position, allowing users to maintain the flow of their writing without disruption.</p>
                    
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                    <li><p style={{ "display": "block" }}>
                        <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/getting-started" rel="noopener noreferrer">
                        Getting Started</a></p>
                    </li>
                    <li><p style={{ "display": "block" }}>
                        <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default" rel="noopener noreferrer">
                        API Reference</a></p>
                    </li>
                    </ul>

                    <p><strong>More Resources</strong></p>                    
                    <p>To explore this and more Syncfusion React Smart AI integrations locally, check out our <a target='_blank'
                        href='https://github.com/syncfusion/smart-ai-samples/tree/master/react/' aria-label="Navigate to explore the syncfusion React AI Demos repository">GitHub
                        repository</a>.</p>
                    
                    <p style={{ "display": "block" }}>Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the {" "}
                        <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor" rel="noopener noreferrer">
                         React DOCX Editor</a> page.</p>
                </div>
                <AIToast/>
            </div>
        )
    }
}

export default function AIToast() {
    let toastInstance: ToastComponent;

    function contentTemplate() {
        return (
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    padding: '12px 16px',
                    color: '#333',
                    fontSize: '14px',
                    lineHeight: '1.5',
                    width: '400px'
                }}
            >
                <div style={{ flex: 1, paddingRight: '8px' }}>
                    <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '6px', letterSpacing:'0.5px' }}>
                        Explore AI Demos
                    </div>
                    You can now explore our <strong>Smart AI demos</strong> with limited AI token usage. Additionally, you can try out our <strong><a href="https://github.com/syncfusion/smart-ai-samples/tree/master/react" target="_blank" style={{ color: '#007bff', textDecoration: 'none' }}>Syncfusion Smart AI Samples</a></strong> locally by using your own API key
                </div>
                <button
                    onClick={() => toastInstance.hide()}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
                        padding: '0',
                        marginTop: '2px',
                        color: '#666'
                    }}
                    aria-label="Close"
                >
                    ✕
                </button>
            </div>
        );
    }

    function toastCreated(): void {
        toastInstance.show();
    }

    return (
        <ToastComponent
            className='ai-toast'
            width={420}
            ref={toast => toastInstance = toast!}
            content={contentTemplate}
            created={toastCreated.bind(this)}
            position={{ X: "Right", Y: "Top" }}
            timeOut={0}
            newestOnTop={true}
        />
    );
};