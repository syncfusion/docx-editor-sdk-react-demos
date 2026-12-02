import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { SampleBase } from '../common/sample-base';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import './default.component.css';
import { DropDownButton } from '@syncfusion/ej2-react-splitbuttons';
import { ListView } from '@syncfusion/ej2-react-lists';
import { defaultDocument } from './data';
DocumentEditorContainerComponent.Inject(Toolbar, Ribbon);

// tslint:disable:max-line-length
export class Export extends SampleBase<{}, {}> {
    private hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public container: DocumentEditorContainerComponent;
    public titleBar: TitleBar;

    private handleExportSelection = (args): void => {
        const element: any = document.getElementById('container');
        const value = args.data.id;
        
        switch (value) {
            case 'docx':
                this.container.documentEditor.save("Sample", 'Docx');
                break;
            case 'sfdt':
                this.container.documentEditor.save("Sample", 'Sfdt');
                break;
            case 'text':
                this.container.documentEditor.save("Sample", 'Txt');
                break;
            case 'dotx':
                this.container.documentEditor.save("Sample", 'Dotx');
                break;
            case 'pdf':
                this.formatSaveToolbar('Pdf', element);
                break;
            case 'html':
                this.formatSaveToolbar('Html', element);
                break;
            case 'odt':
                this.formatSaveToolbar('Odt', element);
                break;
            case 'md':
                this.formatSaveToolbar('Md', element);
                break;
            case 'rtf':
                this.formatSaveToolbar('Rtf', element);
                break;
            case 'wordml':
                this.formatSaveToolbar('Xml', element);
                break;
        }
        args.item.classList.remove('e-active');
    };

    private formatSaveToolbar = (type: string, element: any): void => {
        createSpinner({ target: element });
        showSpinner(element);
        let format = type;
        let url = this.container.documentEditor.serviceUrl + 'Export';
        let fileName = this.container.documentEditor.documentName;
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: this.container.documentEditor.serialize(),
            Filename: fileName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = fileName + '.' + format.toLowerCase();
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
    };

    fileMenuItemClick = (args): void => {
        if (args.item.id) {
            let value: string = args.item.id;
            let sampleName: string = this.container.documentEditor.documentName === '' ? 'sample' : this.container.documentEditor.documentName;

            switch (value) {
                case 'docx':
                    this.container.documentEditor.save(sampleName, 'Docx');
                    break;
                case 'sfdt':
                    this.container.documentEditor.save(sampleName, 'Sfdt');
                    break;
                case 'text':
                    this.container.documentEditor.save(sampleName, 'Txt');
                    break;
                case 'dotx':
                    this.container.documentEditor.save(sampleName, 'Dotx');
                    break;
                case 'pdf':
                    this.formatSave('Pdf');
                    break;
                case 'html':
                    this.formatSave('Html');
                    break;
                case 'odt':
                    this.formatSave('Odt');
                    break;
                case 'md':
                    this.formatSave('Md');
                    break;
                case 'rtf':
                    this.formatSave('Rtf');
                    break;
                case 'wordml':
                    this.formatSave('Xml');
                    break;
            }
        }
    }

    formatSave = (type: string): void => {
        createSpinner({
            target: document.getElementById('container')
        });
        showSpinner(document.getElementById('container'));
        let format: string = type;
        let url = this.container.documentEditor.serviceUrl + 'Export';
        let http = new XMLHttpRequest();
        http.open('POST', url);
        http.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
        http.responseType = 'blob';

        let sfdt = {
            Content: this.container.documentEditor.serialize(),
            Filename: this.container.documentEditor.documentName,
            Format: '.' + format,
        };

        http.onload = (): void => {
            if (http.status === 200) {
                let responseData = http.response;
                let blobUrl = URL.createObjectURL(responseData);
                let downloadLink = document.createElement('a');
                downloadLink.href = blobUrl;
                downloadLink.download = this.container.documentEditor.documentName + '.' + format.toLowerCase();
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


    public rendereComplete(): void {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
    }
    render() {
        return (<div className='control-pane'>
            <div className='control-section'>
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                    <DocumentEditorContainerComponent 
                        id="container" 
                        ref={(scope) => { this.container = scope; }} 
                        style={{ 'display': 'block' }}
                        height={'100%'} 
                        serviceUrl={this.hostUrl} 
                        enableToolbar={true} 
                        toolbarMode={'Ribbon'}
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
                        fileMenuItemClick={this.fileMenuItemClick}
                        locale='en-US' 
                    />
                </div>
            </div>
            <div id="action-description">
                <p>This example illustrates how to efficiently export a document to various formats using the DocumentEditor. You can seamlessly convert your content into formats such as PDF, RTF, HTML, ODT, WordML, Plain Text, Word Template, and Markdown.</p>
            </div>
            <div id="description">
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
    onLoadDefault = (): void => {
        // tslint:disable
        this.container.documentEditor.open(JSON.stringify(defaultDocument));
        this.container.documentEditor.documentName = 'Getting Started';
        this.titleBar.updateDocumentTitle();
        this.container.documentEditor.documentEditorSettings.showRuler = true;
        
        // Initialize export dropdown
        this.initializeExportDropdown();
        
        this.container.documentChange = (): void => {
            this.titleBar.updateDocumentTitle();
            this.container.documentEditor.focusIn();
        };
        // tslint:enable
    }

    initializeExportDropdown = (): void => {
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

        // Use unique IDs for toolbar mode to avoid conflicts when switching modes
        let ddbOption = { target: '#listview-toolbar', cssClass: 'e-caret-hide' };
        let drpDownBtn = new DropDownButton(ddbOption);

        let listviewInstance = new ListView({
            dataSource: dataSource,
            fields: { text: 'text', groupBy: 'category' },
            select: (args): void => {
                // Use the same fileMenuItemClick handler logic for toolbar export
                let value = args.data.id;
                if (value.startsWith('docx') || value.startsWith('sfdt') || value.startsWith('text') || value.startsWith('dotx')) {
                    // Client-side export
                    let formatMap = { 'docx': 'Docx', 'sfdt': 'Sfdt', 'text': 'Txt', 'dotx': 'Dotx' };
                    this.container.documentEditor.save('Sample', formatMap[value]);
                } else {
                    // Server-side export - route through fileMenuItemClick logic
                    this.fileMenuItemClick({ item: { id: value } });
                }
                args.item.classList.remove('e-active');
            },
        });

        drpDownBtn.appendTo('#dropdownbtn-toolbar');
        listviewInstance.appendTo('#listview-toolbar');
        // tslint:enable
    };
}