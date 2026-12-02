import * as ReactDOM from 'react-dom';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import { DropDownButton } from '@syncfusion/ej2-react-splitbuttons';
import { ListView } from '@syncfusion/ej2-react-lists';
import { defaultDocument } from './data';
import './default.component.css';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);
// tslint:disable:max-line-length
const AdvancedExportingView = () => {
    useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let hostUrl: string =
        "https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/";
    let container = useRef<DocumentEditorContainerComponent>(null);
    let titleBar: TitleBar;
    const onLoadDefault =(): void =>{
        // tslint:disable
        container.current.documentEditor.open(JSON.stringify(defaultDocument));
        container.current.documentEditor.documentName = "Getting Started";
        titleBar.updateDocumentTitle();
        
        // Initialize toolbar export dropdown
        initializeToolbarExportDropdown();
        
        container.current.documentChange = (): void => {
            titleBar.updateDocumentTitle();
            container.current.documentEditor.focusIn();
        };
        // tslint:enable
    };

    const initializeToolbarExportDropdown = (): void => {
        // tslint:disable
        let dataSource = [
            { class: 'data', text: 'Word Document (*.docx)', id: 'docx', category: 'Client side exporting' },
            { class: 'data', text: 'Syncfusion Document Text (*.sfdt)', id: 'sfdt', category: 'Client side exporting' },
            { class: 'data', text: 'Plain Text (*.txt)', id: 'text', category: 'Client side exporting' },
            { class: 'data', text: 'Word Template (*.dotx)', id: 'dotx', category: 'Client side exporting' },
            { class: 'data', text: 'PDF (*.pdf)', id: 'pdf', category: 'Server side exporting' },
            { class: 'data', text: 'HyperText Markup Language (*.html)', id: 'html', category: 'Server side exporting' },
            { class: 'data', text: 'OpenDocument Text (*.odt)', id: 'odt', category: 'Server side exporting' },
            { class: 'data', text: 'Markdown (*.md)', id: 'md', category: 'Server side exporting' },
            { class: 'data', text: 'Rich Text Format (*.rtf)', id: 'rtf', category: 'Server side exporting' },
            { class: 'data', text: 'Word XML Document (*.xml)', id: 'wordml', category: 'Server side exporting' },
        ];

        let ddbOption = { target: '#listview-toolbar', cssClass: 'e-caret-hide' };
        let drpDownBtn = new DropDownButton(ddbOption);

        let listviewInstance = new ListView({
            dataSource: dataSource,
            fields: { text: 'text', groupBy: 'category' },
            select: (args): void => {
                // Use the same fileMenuItemClick handler logic for toolbar export
                let value = args.data.id;
                if (value === 'docx' || value === 'sfdt' || value === 'text' || value === 'dotx') {
                    // Client-side export
                    let formatMap = { 'docx': 'Docx', 'sfdt': 'Sfdt', 'text': 'Txt', 'dotx': 'Dotx' };
                    container.current.documentEditor.save('Sample', formatMap[value]);
                } else {
                    // Server-side export - route through fileMenuItemClick logic
                    fileMenuItemClick({ item: { id: value } });
                }
                args.item.classList.remove('e-active');
            },
        });

        drpDownBtn.appendTo('#dropdownbtn-toolbar');
        listviewInstance.appendTo('#listview-toolbar');
        // tslint:enable
    };

    const fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName: string = container.current.documentEditor.documentName === '' ? 'sample' : container.current.documentEditor.documentName;
            switch (value) {
                case 'docx':
                    container.current.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    container.current.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    container.current.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    container.current.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    formatSaveMenu('Pdf');
                    break;
                case 'html':
                    formatSaveMenu('Html');
                    break;
                case 'odt':
                    formatSaveMenu('Odt');
                    break;
                case 'md':
                    formatSaveMenu('Md');
                    break;
                case 'rtf':
                    formatSaveMenu('Rtf');
                    break;
                case 'wordml':
                    formatSaveMenu('Xml');
                    break;
            }
        }
    }

    const formatSaveMenu = (type: string): void => {
        const element = document.getElementById('container');
        createSpinner({
            target: element
        });
        showSpinner(element);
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
                hideSpinner(element);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                URL.revokeObjectURL(blobUrl);
            } else {
                console.error('Request failed with status:', http.status);
                hideSpinner(element);
            }
        };

        http.send(JSON.stringify(sfdt));
    }

    const rendereComplete = (): void => {
        container.current.documentEditor.pageOutline = "#E0E0E0";
        container.current.documentEditor.acceptTab = true;
        container.current.documentEditorSettings.showRuler = true;
        container.current.documentEditor.resize();
        titleBar = new TitleBar(
            document.getElementById("documenteditor_titlebar"),
            container.current.documentEditor,
            true
        );
        onLoadDefault();
    };
    return (<div className='control-pane'>
            <div className='control-section'>
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                    <DocumentEditorContainerComponent
                    id="container"
                    ref={container}
                    style={{ display: "block" }}
                    height={"100%"}
                    toolbarMode='Ribbon'
                    serviceUrl={hostUrl}
                    enableToolbar={true}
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
            <div id="action-description">
                <p>This example illustrates how to efficiently export a document to various formats using the DocumentEditor.</p>
            </div>
            <div id="description">
                <p>This example illustrates how to efficiently export a document to various formats using the DocumentEditor. You can seamlessly convert your content into formats such as PDF, RTF, HTML, ODT, WordML, Plain Text, Word Template, and Markdown.</p>
                <p><strong>Key Features</strong></p>
                <p>In this example, React DOCX Editor provides exporting of the document as follows</p>
                <p><strong>Key Features</strong></p>
                <p style={{ "display": "block" }}>Client-side exporting</p>
                <ul>
                <li>Syncfusion Document Text (*.sfdt)</li>
                    <li>Word Document (*.docx)</li>
                    <li>Word Template (*.dotx)</li>
                    <li>Plain Text (*.txt)</li>
                </ul>
                <p style={{ "display": "block" }}>Server-side exporting</p>
                <ul>
                    <li>PDF (*.pdf)</li>
                    <li>HyperText Markup Language (*.html)</li>
                    <li>Rich Text Format (*.rtf)</li>
                    <li>Markdown (*.md)</li>
                    <li>OpenDocument Text (*.odt)</li>
                </ul>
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
                <p style={{ "display": "block" }}>Looking for the full React DOCX Editor overview, features, pricing, and documentation? Visit the {" "}
                    <a target="_blank" href="https://www.syncfusion.com/docx-editor-sdk/react-docx-editor" rel="noopener noreferrer">
                     React DOCX Editor</a> page.</p>
            </div>
        </div>);

}
export default AdvancedExportingView;
