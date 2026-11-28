import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { DocumentEditorComponent, DocumentEditor, ViewChangeEventArgs, Print } from '@syncfusion/ej2-react-documenteditor';
import { TooltipComponent, Position } from '@syncfusion/ej2-react-popups';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DocumentLoader } from './document-loader';
import { TitleBar } from './title-bar';
import { StatusBar } from './status-bar';
import { weblayout } from './data';
import './print.component.css';
DocumentEditorComponent.Inject(Print);

// tslint:disable:max-line-length
export class PrintView extends SampleBase<{}, {}> {

    public documenteditor: DocumentEditorComponent;
    public containerPanel: HTMLElement;
    public titleBar: TitleBar;
    public statusBar: StatusBar;
    public documentLoader: DocumentLoader;
    public rendereComplete(): void {
        this.containerPanel = document.getElementById('documenteditor_container_panel');
        this.documenteditor.pageOutline = '#E0E0E0';
        this.documenteditor.resize();
        this.documenteditor.documentEditorSettings.printDevicePixelRatio = 2;
        this.documentLoader = new DocumentLoader(this.documenteditor);
        this.onLoadDefault();
        this.documenteditor.viewChange = (e: ViewChangeEventArgs) => {
            this.onViewChange(e);
        };
        this.documenteditor.documentChange = (): void => {
            this.applyPageCountAndDocumentTitle();
        };
        this.titleBar = new TitleBar(document.getElementById('documenteditor_titlebar'), this.documenteditor, false);
        this.statusBar = new StatusBar(document.getElementById('documenteditor_statusbar'), this.documenteditor);
        this.applyPageCountAndDocumentTitle();
        document.getElementById('uploadfileButton').addEventListener('change', this.onFileChange);
        
        document.getElementById('uploadfileButton').setAttribute('accept', '.doc,.docx,.rtf,.txt,.sfdt');
        this.documenteditor.zoomFactorChange = (): void => {
            this.statusBar.updateZoomContent();
        };
    }
    render() {
        return (<div className='control-pane'>
            <div className="col-lg-8 control-section">
                <input type="file" id="uploadfileButton" aria-label="Select a document to open" style={{ position: 'fixed', left: '-100em' }} />
                <div id="panel">
                <div id='documenteditor_titlebar' className="e-de-ctn-title">
                        </div>
                        <div id="documenteditor_container_panel" style={{ position: 'relative', "display":"block", "height": "calc(100vh - 230px)"}}>
                            <DocumentEditorComponent id="container" ref={(scope) => { this.documenteditor = scope; }} height={'100%'} enablePrint={true} />
                        </div>
                    <div id="documenteditor_statusbar">
                    </div>
                    <div className="overlay" id="popup-overlay" style={{ display: 'block' }}></div>
                        <div id="waiting-popup">
                            <svg className="circular" height="40" width="40">
                                <circle className="circle-path" cx="25" cy="25" r="20" fill="none" strokeWidth="6" strokeMiterlimit="10" />
                            </svg>
                        </div>
                </div>
            </div>
            <div className="col-lg-4 property-section">
                <div style={{'paddingTop': '20px'}}>
                    <b >Document Editor settings</b>
                </div>
                <table style={{ 'marginTop': '10px', 'marginBottom': '30px' }}>
                    <tbody>
                        <tr>
                            <td style={{ 'width': '50%' }}>
                                <span style={{ 'paddingRight': '10px' }}>Device pixel ratio:</span>
                            </td>
                            <td style={{ 'width': '50%' }}>
                                <TooltipComponent target='#printNumeric' content='Specifies the device pixel ratio for the image generated while printing the document.'>
                                    <NumericTextBoxComponent id='printNumeric' width='120px' value={2} min={1} max={10} step={0.5} format='n'
                                        decimals={1} change={this.onPixelRatioChange.bind(this)} >
                                    </NumericTextBoxComponent>
                                </TooltipComponent>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div id="action-description">
                <p>This sample demonstrates how to view and print Word documents online using document editor.</p>
            </div>
            <div id="description">
                <p>In this example, document editor is defined as lightweight by injecting only the modules that are necessary for opening and printing Word documents.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Open Word documents with document elements like text, images, hyperlinks, tables, bookmarks, page numbers, tables of contents, headers, and footers.</li>
                    <li>Scroll or navigate to specific pages.</li>
                    <li>Print Word documents in required quality by using your own device pixel ratio.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                <li><p style={{ "display": "block" }}>
                    <a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-processor/react/print" rel="noopener noreferrer">
                    Print in React DOCX Editor</a></p>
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
        );
    }


    onPixelRatioChange = (args: any): void  => {
        this.documenteditor.documentEditorSettings.printDevicePixelRatio = args.value;
    }

    onFileChange = (args: any): void => {
        if (args.target.files[0]) {
            let path: any = args.target.files[0];
            if (path.name.substr(path.name.lastIndexOf('.')) === '.sfdt') {
                let fileReader: FileReader = new FileReader();
                fileReader.onload = (e: any) => {
                    let contents: any = e.target.result;
                    this.documenteditor.open(contents);
                };
                fileReader.readAsText(path);
                this.documenteditor.documentName = path.name.substr(0, path.name.lastIndexOf('.'));
            } else {
                this.documentLoader.loadFile(path);
            }
        }
        event.preventDefault();
    }
    onLoadDefault = (): void => {
        let waitingPopUp: HTMLElement = document.getElementById('waiting-popup');
        let overlay: HTMLElement = document.getElementById('popup-overlay');
        this.documentLoader.loadDefault(weblayout);
        this.documenteditor.documentName = 'Print';
        waitingPopUp.style.display = 'none';
        overlay.style.display = 'none';
    }
    updateContainerSize = (): void => {
        let titleBarDiv: HTMLElement = document.getElementById('documenteditor_titlebar');
        let statusBarDiv: HTMLElement = document.getElementById('documenteditor_statusbar');
        if (this.containerPanel && titleBarDiv && statusBarDiv) {
            var height = (window.innerHeight -
                    (titleBarDiv.offsetHeight + statusBarDiv.offsetHeight)) + 'px';
            this.containerPanel.style.height = height;
            this.documenteditor.height = height;
        }
    }
    applyPageCountAndDocumentTitle = (): void => {
        //Sets Document name.
        this.titleBar.updateDocumentTitle();
        this.statusBar.updatePageCount();
    }
    onViewChange = (args: ViewChangeEventArgs): void => {
        this.statusBar.updatePageNumberOnViewChange(args);
    }
}