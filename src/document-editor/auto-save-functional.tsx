import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { defaultDocument } from './data';
import './default.component.css';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
DocumentEditorContainerComponent.Inject(Toolbar,Ribbon);
// tslint:disable:max-line-length
const DocumentEditorAutoSave = () => {
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
        onLoadDefault();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    let contentChanged: boolean = false;
    const onLoadDefault = (): void => {
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Auto Save";
        container.current.documentEditorSettings.showRuler = true;
        titleBar.updateDocumentTitle();
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
    };
    const rendereComplete = (): void => {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        onLoadDefault();
        titleBar.showButtons(false);
        setInterval(() => {
            if (contentChanged) {
                //You can save the document as below
                container.current.documentEditor
                    .saveAsBlob("Docx")
                    .then((blob: Blob) => {
                        let exportedDocumment: Blob = blob;
                        //Now, save the document where ever you want.
                        /* tslint:disable */
                        let span: HTMLElement = document.createElement("span");
                        let date: Date = new Date();
                        let time: string =
                            date.getHours() +
                            ":" +
                            date.getMinutes() +
                            ":" +
                            date.getSeconds();
                        span.innerHTML = "Auto saved at <b>" + time + "</b><hr>";
                        let log: HTMLElement = document.getElementById("AutosaveLog");
                        log.insertBefore(span, log.firstChild);
                    });
                contentChanged = false;
            }
        }, 15000);
        container.current.contentChange = (): void => {
            contentChanged = true;
        };
    };
    const clearLog = () => {
        document.getElementById("AutosaveLog").innerHTML = "";
    };
    

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save('Sample', 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save('Sample', 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save('Sample', 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save('Sample', 'Dotx');
                    break;
                case 'pdf':
                    formatSave('Pdf');
                    break;
                case 'html':
                    formatSave('Html');
                    break;
                case 'odt':
                    formatSave('Odt');
                    break;
                case 'md':
                    formatSave('Md');
                    break;
                case 'rtf':
                    formatSave('Rtf');
                    break;
                case 'wordml':
                    formatSave('Xml');
                    break;
            }
        }
    }

    const formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = container.current.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: container.current.documentEditor.serialize(),
            Filename: container.current.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = container.current.documentEditor.documentName + '.' + format.toLowerCase();
                document.body.appendChild(downloadLink);
                hideSpinner(document.getElementById('container'));
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(document.getElementById('container'));
            }
        };

        http.send(JSON.stringify(sfdt));
    }
    return (
        <div className="control-pane">
            <div className="col-lg-9 control-section">
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                    <DocumentEditorContainerComponent
                        id="container"
                        ref={container}
                        style={{ display: "block" }}
                        serviceUrl={hostUrl}
                        enableToolbar={true}
                        height={"100%"}
                        toolbarMode= {"Ribbon"}
                        locale="en-US"
                        fileMenuItems={['New', 'Open', {
                            text: 'Export',
                            id: 'custom_item',
                            iconCss: 'e-icons e-export',
                            items: [
                                { id: 'sfdt', text: 'Syncfusion Document Text (*.sfdt)' },
                                { id: 'docx', text: 'Word Document (*.docx)' },
                                { id: 'dotx', text: 'Word Template (*.dotx)' },
                                { id: 'text', text: 'Plain Text (*.txt)' },
                                { id: 'pdf', text: 'PDF (*.pdf)' },
                                { id: 'html', text: 'HyperText Markup Language (*.html)' },
                                { id: 'rtf', text: 'Rich Text Format (*.rtf)' },
                                { id: 'md', text: 'Markdown (*.md)' },
                                { id: 'odt', text: 'OpenDocument Text (*.odt)' }, 
                                { id: 'wordml', text: 'Word XML Document (*.xml)' }
                            ]
                        }, 'Print']}
                        fileMenuItemClick={fileMenuItemClick}
                    />
                </div>
            </div>
            <div className="col-lg-3 property-section">
                <div className="property-panel-header">Auto save log</div>
                <table id="property" title="Auto save log">
                    <tbody>
                        <tr>
                            <td>
                                <div
                                    className="eventarea"
                                    style={{ height: "150px", overflow: "auto" }}
                                >
                                    <span
                                        className="AutosaveLog"
                                        id="AutosaveLog"
                                        style={{ wordBreak: "normal" }}
                                    ></span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div
                                    className="evtbtn"
                                    style={{ paddingBottom: "10px", paddingLeft: "50px" }}
                                >
                                    <ButtonComponent id="clear" onClick={clearLog.bind(this)}>
                                        Clear
                                    </ButtonComponent>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div id="action-description">
                <p>
                    This example demonstrates how to enable auto save functionality in document editor.
                </p>
            </div>
            <div id="description">
                <div>
                    <p>
                        In this example, you can automically save the edited content in
                        regular interval of time.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <p> Auto Save Log - It helps reduce the risk of data loss by saving an open document
                        automatically at customized intervals.
                    </p>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                    <li><p style={{ "display": "block" }}>
                        <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/export/" rel="noopener noreferrer">
                        Auto Save in React DOCX Editor</a></p>
                    </li>
                    <li><p style={{ "display": "block" }}>
                        <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default" rel="noopener noreferrer">
                        API Reference</a></p>
                    </li>
                    </ul>
                    <p style={{ "display": "block" }}>Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the {" "}
                        <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor" rel="noopener noreferrer">
                         React DOCX Editor</a> page.</p>
                </div>
            </div>
        </div>
    );
}
export default DocumentEditorAutoSave;
