import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from '@syncfusion/ej2-react-documenteditor';
import { DropDownListComponent  } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TitleBar } from './title-bar';
import './default.component.css';
import { trackchanges } from './data';
DocumentEditorContainerComponent.Inject(Toolbar,Ribbon);

// tslint:disable:max-line-length
interface State {
  isApplyDisabled: boolean;
}
export class TrackChanges extends SampleBase<{}, State> {
    constructor(props: {}) {
    super(props);
    // initialize state
    this.state = {
      isApplyDisabled: true
    };
  }
    private hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public container: DocumentEditorContainerComponent;
    public titleBar: TitleBar;
    public rendereComplete(): void {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
        this.titleBar.showButtons(false);
    }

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

    // Track Changes revision color dropdown data
    private revisionColorData: { Text: string; Value: string }[] = [
        { Text: 'By author', Value: 'byAuthor' },
        { Text: 'Blue', Value: '#0000FF' },
        { Text: 'Red', Value: '#FF0000' },
        { Text: 'Pink', Value: '#FFC0CB' },
        { Text: 'Yellow', Value: '#FFFF00' }
    ];

    private insertionDrop!: DropDownListComponent;
    private deletionDrop!: DropDownListComponent;
    private insertedRowsDrop!: DropDownListComponent;
    private deletedRowsDrop!: DropDownListComponent;
    private applyBtnRef!: ButtonComponent;

    private fields = { text: 'Text', value: 'Value' };

    onColorChange = (): void => {
        this.setState({ isApplyDisabled: false } as State);
        if (this.applyBtnRef) {
            this.applyBtnRef.disabled = false;
        }
    };

    onApply = (): void => {
        if (this.container != null) {
            this.container.documentEditorSettings.revisionSettings = {
                insertRevisionColor: (this.insertionDrop && this.insertionDrop.value) as string,
                deleteRevisionColor: (this.deletionDrop && this.deletionDrop.value) as string,
                insertedRowColor: (this.insertedRowsDrop && this.insertedRowsDrop.value) as string,
                deletedRowColor: (this.deletedRowsDrop && this.deletedRowsDrop.value) as string
            };
        }
    };


    render() {
        return (<div className='control-pane'>
            <div className='row'>
            <div className="col-lg-10 control-section">
                <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                    <DocumentEditorContainerComponent id="container" ref={(scope) => { this.container = scope; }} style={{ 'display': 'block' }}
                        height={'100%'} toolbarMode={'Ribbon'} serviceUrl={this.hostUrl} enableToolbar={true} locale='en-US' showPropertiesPane={false} enableTrackChanges={true}
                        userColor={'#b70f34'} currentUser={'Nancy Davolio'} 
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
                        fileMenuItemClick={this.fileMenuItemClick}/>
                </div>
            </div>
            <div className="col-lg-2 property-section">
                <div style={{ paddingTop: '20px' }}>
                    <b>Revision Color Settings</b>
                </div>
                <div style={{ marginTop: '15px' }}>
                    <div style={{ paddingTop: '10px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Insertion:</label>
                        <DropDownListComponent
                            id="insertion-color"
                            ref={(scope) => { this.insertionDrop = scope; }}
                            dataSource={this.revisionColorData}
                            fields={this.fields}
                            value="byAuthor"
                            placeholder="Insertion"
                            floatLabelType="Never"
                            width="100%"
                            change={this.onColorChange.bind(this)}
                        />
                    </div>
                    <div style={{ paddingTop: '10px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Deletion:</label>
                        <DropDownListComponent
                            id="deletion-color"
                            ref={(scope) => { this.deletionDrop = scope; }}
                            dataSource={this.revisionColorData}
                            fields={this.fields}
                            value="byAuthor"
                            placeholder="Deletion"
                            floatLabelType="Never"
                            width="100%"
                            change={this.onColorChange.bind(this)}
                        />
                    </div>
                    <div style={{ paddingTop: '10px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Inserted Rows:</label>
                        <DropDownListComponent
                            id="inserted-rows-color"
                            ref={(scope) => { this.insertedRowsDrop = scope; }}
                            dataSource={this.revisionColorData}
                            fields={this.fields}
                            value="byAuthor"
                            placeholder="Inserted Rows"
                            floatLabelType="Never"
                            width="100%"
                            change={this.onColorChange.bind(this)}
                        />
                    </div>
                    <div style={{ paddingTop: '10px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Deleted Rows:</label>
                        <DropDownListComponent
                            id="deleted-rows-color"
                            ref={(scope) => { this.deletedRowsDrop = scope; }}
                            dataSource={this.revisionColorData}
                            fields={this.fields}
                            value="byAuthor"
                            placeholder="Deleted Rows"
                            floatLabelType="Never"
                            width="100%"
                            change={this.onColorChange.bind(this)}
                        />
                    </div>
                </div>
                <div style={{ paddingTop: '15px', marginBottom: '10px' }}>
                    <ButtonComponent
                        id="apply-btn"
                        ref={(scope) => { this.applyBtnRef = scope; }}
                        cssClass="e-primary"
                        disabled={this.state.isApplyDisabled}
                        onClick={this.onApply.bind(this)}
                    >
                        Apply
                    </ButtonComponent>
                </div>
            </div>
            </div>
            <div id="action-description">
                <p>This example demonstrates the track changes in DocumentEditor to view, make and accept or reject the changes. To unprotect the document, use password '123'.</p>
            </div>
            <div id="description">
                <p>In this example, you can find track changes feature in the document editor.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Accept changes</li>
                    <li>Reject changes</li>
                    <li>Accept all</li>
                    <li>Reject all</li>
                    <li>Configure custom colors for revision authors</li>
                    <li>Configure colors for insertion, deletion, and table row revisions</li>
                </ul>
                
                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/track-changes" rel="noopener noreferrer">
                    Track Changes in React DOCX Editor</a></p>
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
        this.container.documentEditor.open(JSON.stringify(trackchanges));
        this.container.documentEditor.documentName = 'Track Changes';
        this.titleBar.updateDocumentTitle();
        this.container.documentEditor.documentEditorSettings.showRuler = true;
        this.container.documentEditor.showRestrictEditingPane(false);
        this.container.documentChange = (): void => {
            this.titleBar.updateDocumentTitle();
            this.container.documentEditor.focusIn();
        };
    }

    }