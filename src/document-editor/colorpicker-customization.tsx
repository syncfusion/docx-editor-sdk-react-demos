import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { createSpinner, showSpinner, hideSpinner } from '@syncfusion/ej2-popups';
import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';
import { TitleBar } from './title-bar';
import './default.component.css';
import { defaultDocument } from './data';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
DocumentEditorContainerComponent.Inject(Toolbar);

// tslint:disable:max-line-length
export class Default extends SampleBase<{}, {}> {
    private hostUrl: string = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
    public container: DocumentEditorContainerComponent;
    public palleteRadio: RadioButtonComponent;
    public pickerRadio: RadioButtonComponent;
    public titleBar: TitleBar;
    public rendereComplete(): void {
        this.container.documentEditor.pageOutline = '#E0E0E0';
        this.container.documentEditor.acceptTab = true;
        this.container.documentEditor.resize();
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.container.documentEditor, true);
        this.onLoadDefault();
    }
    private initializePicker(args: ChangeEventArgs){
        let isPicker=this.pickerRadio.checked;
        if (isPicker) {
            this. container.documentEditorSettings.colorPickerSettings = { mode:'Picker'};
        }
    }
    private initializePalette(args: ChangeEventArgs){
        let isPallete=this.palleteRadio.checked;
        if (isPallete) {
            this.container.documentEditorSettings.colorPickerSettings = { mode:'Palette'};
        }
    }
    private showButtons(args: ChangeEventArgs){
        this.container.documentEditorSettings.colorPickerSettings = {showButtons : args.checked  };
    }
    private modeSwitch(args: ChangeEventArgs){
        this.container.documentEditorSettings.colorPickerSettings = { modeSwitcher: args.checked };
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
    render() {
        return (<div className='control-pane'>
            <div>
                <div className="col-lg-9 control-section">
                    <div id='documenteditor_titlebar' className="e-de-ctn-title"></div>
                    <div id="documenteditor_container_body" style={{"display":"block", "height": "calc(100vh - 230px)"}}>
                        <DocumentEditorContainerComponent id="container" ref={(scope) => { this.container = scope; }} style={{ 'display': 'block' }}
                        height={'100%'} serviceUrl={this.hostUrl} enableToolbar={true} locale='en-US'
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
                        }, 'Print']} fileMenuItemClick={this.fileMenuItemClick}/>
                    </div>
                </div>
                <div className="col-lg-3 property-section">
                <div style={{ paddingTop: '20px' }}>
                    <b>Color picker settings</b>
                </div>
            <table style={{ marginTop: '20px', marginBottom: '30px' }}>
                <tbody>
                    <tr>
                        <td style={{ width: '50%', paddingTop: '20px' }}>
                            <div>
                            <RadioButtonComponent label='Picker' name="state" value="Picker" change={this.initializePicker.bind(this)} ref={(scope) => { this.pickerRadio = scope; }}></RadioButtonComponent>
                            </div>
                        </td>
                        <td style={{ width: '50%', paddingTop: '20px' }}>
                            <div>
                            <RadioButtonComponent checked={true} label='Palette' name='state' value='Palette' change={this.initializePalette.bind(this)} ref={(scope) => { this.palleteRadio = scope; }}></RadioButtonComponent>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td style={{ width: '50%', paddingTop: '20px', paddingRight: '20px' }}>
                            <div>
                            <CheckBoxComponent checked={true} label='Show Buttons' change={this.showButtons.bind(this)}></CheckBoxComponent>
                            </div>        
                        </td>
                        <td style={{ width: '50%', paddingTop: '20px' }}>
                            <div>
                            <CheckBoxComponent checked={true} label='Mode Switcher' change={this.modeSwitch.bind(this)}></CheckBoxComponent>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        </div>
            <div id="action-description">
                <p>This example explains how to customize the color picker used for font, border color in Document.</p>
            </div>
            <div id="description">
            <p><strong>Key Features</strong></p>
            <p>Color picker's can be customized for the default apperance as Picker or Palette mode for font, border color. </p>

            <p><strong>Documentation Links</strong></p>
            <ul>
            <li><p style={{ "display": "block" }}>
                <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/how-to/customize-color-picker" rel="noopener noreferrer">
                How to Customize Color Picker in React DOCX Editor</a></p>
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
        this.container.documentEditor.open(JSON.stringify(defaultDocument));
        this.container.documentEditor.documentName = 'Getting Started';
        this.titleBar.updateDocumentTitle();
        this.container.documentEditor.documentEditorSettings.showRuler = true;
        this.container.documentEditor.documentEditorSettings.colorPickerSettings= { mode: 'Palette', modeSwitcher: true, showButtons: true };
        this.container.documentChange = (): void => {
        this.titleBar.updateDocumentTitle();
        this.container.documentEditor.focusIn();
        };
    }
}