import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { updateAISampleSection } from '../common/sample-base';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
/* custom code start*/
/* custom code end*/

export class SmartEditor extends SampleBase<{}, {}> {
     componentDidMount() {
          updateAISampleSection(); 
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <img src={'src/document-editor/images/smart-editor.gif'} width='100%' alt="Showcase smart editor Gif" height='100%'></img>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates the capabilities of the Smart Editor in enhancing document editing within the React DOCX Editor.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        This sample demonstrates the capabilities of the Smart Editor in enhancing document editing within the
                        React DOCX Editor. Users can refine their content by:
                    </p>
                    <ul>
                        <li>Rewriting text for improved clarity and style.</li>
                        <li>Checking grammar to ensure correct language use.</li>
                        <li>Translating content into different languages seamlessly.</li>
                    </ul>
                    <p>With the selection context feature, users can enhance their writing quality directly within the editor, making
                        it easier to achieve polished and accurate documents.</p>

                    <p><strong>Key Features</strong></p>
                    <p>
                        <strong>Rewriting:</strong> The rewriting feature enables users to rephrase sentences or paragraphs, enhancing
                        content clarity and adapting the tone to fit different contexts. This tool is designed to improve the overall
                        readability and effectiveness of the document.
                    </p>
                    <p><strong>Grammar Check:</strong> The grammar check function scans the document for grammatical errors, providing
                        suggestions for corrections related to subject-verb agreement, punctuation, and sentence structure. This ensures
                        the document maintains high grammatical accuracy.</p>
                    <p><strong>Translation:</strong> The translation feature allows users to convert the document content into multiple
                        languages. This is particularly useful for creating multilingual documents or understanding content written in
                        foreign languages.</p>
                        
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