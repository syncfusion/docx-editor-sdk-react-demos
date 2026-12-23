import * as React from 'react';
import { DocumentEditorContainerComponent } from '@syncfusion/ej2-react-documenteditor';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from '../common/sample-base';
import './default.component.css';
import { originalDocument, revisedDocument } from './data';

interface CompareDocumentsState {
    originalFile: File | null;
    revisedFile: File | null;
    showResult: boolean;
    compareClicked: boolean;
    showRevisions: boolean;
}

class CompareDocuments extends React.Component<{}, CompareDocumentsState> {

    private editorRef1 = React.createRef<DocumentEditorContainerComponent>();
    private editorRef2 = React.createRef<DocumentEditorContainerComponent>();


    //Utilise the correct Service URL where the Import and CompareDocument Web APIs are hosted.
    //If you choose to use localhost, please update the URL below to 'http://localhost:62870/api/DocumentEditor/';
    private serviceUrl: string =
        'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';

    constructor(props: {}) {
        super(props);

        this.state = {
            originalFile: null,
            revisedFile: null,
            showResult: true,
            compareClicked: false,
            showRevisions: false
        };
    }

    private openFileInEditor = async (
        file: File,
        editorRef: React.RefObject<DocumentEditorContainerComponent>
    ) => {

        if (file.name.endsWith('.sfdt')) {
            const reader = new FileReader();

            reader.onload = (e) => {
                const docData = e.target?.result as string | undefined;

                if (docData && editorRef.current?.documentEditor) {
                    editorRef.current.documentEditor.showRevisions = false;
                    editorRef.current.documentEditor.open(docData);
                }
            };

            reader.readAsText(file);
        }
        else {

            const formData = new FormData();
            formData.append('file', file);

            try {

                const response = await fetch(this.serviceUrl + 'Import', {
                    method: 'POST',
                    body: formData
                });

                const sfdtString = await response.text();

                let sfdtObject: any = null;

                try {
                    sfdtObject = JSON.parse(sfdtString);
                }
                catch {
                    alert("Failed to process the compared document due to no valid JSON. Please try again.");
                }

                if (sfdtObject && editorRef.current?.documentEditor) {
                    editorRef.current.documentEditor.showRevisions = false;
                    editorRef.current.documentEditor.open(sfdtObject);
                }
                else {
                    alert("Unable to display the compared document. Please try again.");
                }
            }
            catch {
                alert('This Compare Documents demo supports only DOCX and SFDT file formats. Please select a valid DOCX or SFDT document and try again.');
            }
        }
    };

    private onCompare = async () => {

        this.setState({
            compareClicked: false,
            showRevisions: false
        });

        setTimeout(async () => {

            this.setState({
                compareClicked: true
            });

            const {
                showResult,
                originalFile,
                revisedFile
            } = this.state;
      if(originalFile != null && revisedFile != null){
        const isOriginalSupported =
          originalFile.name.endsWith('.sfdt') ||
          originalFile.name.endsWith('.docx');

        const isRevisedSupported =
          revisedFile.name.endsWith('.sfdt') ||
          revisedFile.name.endsWith('.docx');

        if (isOriginalSupported && isRevisedSupported) {
          this.showHideWaitingIndicator(true);

          if (showResult) {

            if (originalFile) {
              await this.openFileInEditor(originalFile, this.editorRef1);
            }

            if (originalFile && revisedFile) {
              await this.loadComparedDocumentAndOpen(
                this.editorRef2,
                originalFile,
                revisedFile
              );
            }
          }
          else {

            if (originalFile) {
              await this.openFileInEditor(originalFile, this.editorRef1);
            }

            if (revisedFile) {
              await this.openFileInEditor(revisedFile, this.editorRef2);
            }
          }

          this.showHideWaitingIndicator(false);
        }
      }

      }, 0);
    };

    // open the compared document in the editor (right editor)
    private loadComparedDocumentAndOpen = async (
        editorRef2: React.RefObject<DocumentEditorContainerComponent>,
        originalFile: File,
        revisedFile: File
    ) => {

        const formData = new FormData();

        formData.append("originalFile", originalFile);
        formData.append("revisedFile", revisedFile);
        formData.append("author", "Author");
        formData.append("dateTime", new Date().toISOString());

        const response = await fetch(this.serviceUrl + 'CompareDocuments', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            alert('Failed to fetch compared document.');
            return;
        }

        const sfdtString = await response.text();

        let sfdtObject: any = null;

        try {
            sfdtObject = JSON.parse(sfdtString);
        }
        catch {
            alert("Failed to process the compared document due to no valid JSON. Please try again.");
            return;
        }

        if (sfdtObject && editorRef2.current?.documentEditor) {
            editorRef2.current.documentEditor.showRevisions = false;
            editorRef2.current.documentEditor.open(sfdtObject);
        }
        else {
            alert("Unable to display the compared document. Please try again.");
        }
    };

    // Download the revised/result file (right editor)
    private onDownload = () => {

        if (this.editorRef2.current?.documentEditor) {
            this.editorRef2.current.documentEditor.save('Result', 'Docx');
        }
    };

    showHideWaitingIndicator = (show: boolean) => {
      let waitingPopUp: HTMLElement | null = document.getElementById("waiting-popup");
      let inActiveDiv: HTMLElement | null = document.getElementById("popup-overlay");
      if(waitingPopUp && inActiveDiv){
        inActiveDiv.style.display = show ? "block" : "none";
        waitingPopUp.style.display = show ? "block" : "none";
    }
    };

    componentDidMount(): void {
        this.initializeEditors();
    }    

    private initializeEditors(): void {

        const editor1 = this.editorRef1.current?.documentEditor;
        const editor2 = this.editorRef2.current?.documentEditor;

        if (editor1 && editor2) {
            editor1.open(JSON.stringify(originalDocument));
			      editor2.showRevisions = false;
            editor2.open(JSON.stringify(revisedDocument));

            editor1.viewChange = () => {
                const pos = editor1.selection.getScrollPosition();
                editor2.selection.setScrollPosition(pos);
            };

            editor2.viewChange = () => {
                const pos = editor2.selection.getScrollPosition();
                editor1.selection.setScrollPosition(pos);
            };
        }
    }

    private toggleRevisionPane = () => {

      this.setState({
        showRevisions: !this.state.showRevisions
      });
      
      let editor2 = this.editorRef2.current?.documentEditor;
      if (editor2) {
        editor2.showRevisions = !this.state.showRevisions;
      }
    }

    public render() {

        const {
            originalFile,
            revisedFile,
            showResult,
            compareClicked,
            showRevisions
        } = this.state;

        return (
          <div className="control-pane">

            <div className="control-section" style={{ width: '100%' }}>
            
                  {/* Shared Container */}
                  <div
                    style={{
                      width: 760,
                      margin: '10px auto'
                    }}
                  >
                    {/* Upload Row */}
                    <div style={{ display: 'flex', gap: 6 }}>
            
                      {/* Original */}
                      <div
                        style={{
                          width: 360,
                          borderRadius: 6,
                          padding: 14,
                          border: '1px dashed #ccc'
                        }}
                      >
                        {/* Top row */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span>Original document</span>
            
                          <label
                            style={{
                              padding: '4px 10px',
                              border: '1px solid #ccc',
                              borderRadius: 4,
                              cursor: 'pointer'
                            }}
                          >
                            Choose file
                            <input
                              type="file"
                              style={{ display: 'none' }}
                              accept=".docx,.sfdt"
                              onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                  this.setState({
                                      originalFile: file,
                                      compareClicked: false
                                  });
                              }
                          }}
                            />
                          </label>
                        </div>
            
                        {/* Filename + Delete */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 6,
                            fontSize: 12,
                            color: '#666'
                          }}
                        >
                          <span>
                            {originalFile
                              ? `${originalFile.name} (${Math.round(originalFile.size / 1024)} KB)`
                              : 'Supported formats: SFDT, DOCX'}
                          </span>
            
                          {originalFile && (
                            <span
                              className="e-icons e-trash"
                              onClick={() =>
                                this.setState({
                                    originalFile: null
                                })
                              }
                              style={{
                                cursor: 'pointer'
                              }}
                              title="Remove file"
                            />
                          )}
                        </div>
                      </div>
            
                      {/* Revised */}
                      <div
                        style={{
                          width: 360,
                          borderRadius: 6,
                          padding: 14,
                          border: '1px dashed #ccc'
                        }}
                      >
                        {/* Top row */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span>Revised document</span>
            
                          <label
                            style={{
                              padding: '4px 10px',
                              border: '1px solid #ccc',
                              borderRadius: 4,
                              cursor: 'pointer'
                            }}
                          >
                            Choose file
                            <input
                              type="file"
                              style={{ display: 'none' }}
                              accept=".docx,.sfdt"
                              onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                  this.setState({
                                      revisedFile: file,
                                      compareClicked: false
                                  });
                              }
                              }}
                            />
                          </label>
                        </div>
            
                        {/* Filename + Delete */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginTop: 6,
                            fontSize: 12,
                            color: '#666'
                          }}
                        >
                          <span>
                            {revisedFile
                              ? `${revisedFile.name} (${Math.round(revisedFile.size / 1024)} KB)`
                              : 'Supported formats: SFDT, DOCX'}
                          </span>
            
                          {revisedFile && (
                            <span
                              className="e-icons e-trash"
                              onClick={() =>
                                  this.setState({
                                      revisedFile: null
                                  })
                              }
                              style={{
                                cursor: 'pointer'
                              }}
                              title="Remove file"
                            />
                          )}
                        </div>
                      </div>
                    </div>
            
                    {/* Controls */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 12
                      }}
                    >
                      {/* Checkbox */}
                      <div>
                        <label
                          htmlFor="showResultCheckbox"
                          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                        >
                          <input
                            id="showResultCheckbox"
                            type="checkbox"
                            checked={this.state.showResult}
                            onChange={(e) =>
                              this.setState({
                                showResult: e.target.checked
                              })
                            }
                            style={{ marginRight: 6 }}
                          />
                          <span>Show comparison results with tracked changes</span>
                        </label>
                      </div>
            
                      {/* Buttons */}
                      <div style={{ display: 'flex', gap: 10, marginRight:32 }}>
                        <ButtonComponent
                          cssClass="e-primary"
                          disabled={!this.state.originalFile || !this.state.revisedFile}
                          onClick={this.onCompare}
                        >
                          Compare
                        </ButtonComponent>
            
                        <ButtonComponent
                          cssClass="e-outline e-flat e-primary"
                          disabled={!this.state.compareClicked}
                          onClick={this.onDownload}
                          iconCss="e-icons e-download"
                        >
                          Download Result Document
                        </ButtonComponent>
                      </div>
                    </div>
                  </div>
            
                  {/* Editors */}
                  <div
                    style={{
                      display: 'flex',
                      gap: 6,
                      height: "calc(100vh - 330px)",
                      padding: '0px 10px'
                    }}
                  >
                    {/* Left Editor */}
                    <div
                      style={{
                        width: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid #ddd',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="e-de-ctn-title" style={{ padding: '8px', fontWeight: 600 }}>
                        Original Document
                      </div>
            
                      <div style={{ flex: 1, "display":"block", "height": "calc(100vh - 330px)"}}>
                        <DocumentEditorContainerComponent
                          id="editor1"
                          ref={this.editorRef1}
                          serviceUrl={this.serviceUrl}
                          height="100%"
                          width="100%"
                          enableToolbar={false}
                          showPropertiesPane={false}
                        />
                      </div>
                    </div>
            
                    {/* Right Editor */}
                    <div
                      style={{
                        width: '50%',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '1px solid #ddd',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="e-de-ctn-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div style={{ float: 'left', padding: '8px', fontWeight: 600, flex: 1  }}>
                          {this.state.showResult
                            ? 'Result Document (with tracked changes)'
                            : 'Revised Document'}
                        </div>
                        {this.state.showResult &&
                          <ButtonComponent style={{ float: 'right', fontWeight: 400, 
                              background: 'transparent', boxShadow: 'none',
                              borderColor: 'transparent', borderRadius: '0px',
                              color: 'inherit', fontSize: '12px'}}
                              className='e-de-ctn-title'
                              title="Show/Hide Revisions Pane"
                              onClick={this.toggleRevisionPane}>
                              <span className='e-icons e-eye'></span>
                              {this.state.showRevisions ? ' Hide Review Pane' : ' Show Review Pane'}
                          </ButtonComponent>
                        }
                      </div>
            
                      <div style={{ flex: 1, "display":"block", "height": "calc(100vh - 330px)"}}>
                        <DocumentEditorContainerComponent
                          id="editor2"
                          ref={this.editorRef2}
                          serviceUrl={this.serviceUrl}
                          height="100%"
                          width="100%"
                          enableToolbar={false}
                          showPropertiesPane={false}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div id="action-description">
                    <p>This example demonstrates Word document comparison in the Document Editor. Upload two documents and click "Compare" to view differences as tracked changes.</p>
                  </div>
                  <div id="description">
                    <p>This example showcases Word document comparison capabilities in the Document Editor, including:</p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                      <li>Upload and compare two versions of Word documents in DOCX or SFDT format.</li>
                      <li>Compare documents using the Syncfusion .NET Word Library (DocIO) on the server side.</li>
                      <li>View the comparison result in the Document Editor with differences highlighted as tracked changes.</li>
                      <li>Download the compared document with tracked changes preserved.</li>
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
                </div>

                {/* Loading Progress */}
                <div className="overlay" id="popup-overlay"></div>
                <div id="waiting-popup">
                  <svg className="circular" height="40" width="40">
                    <circle
                      className="circle-path"
                      cx="25"
                      cy="25"
                      r="20"
                      fill="none"
                      strokeWidth="6"
                      strokeMiterlimit="10" 
                    />
                  </svg>
                </div>      
        </div>
        );
    }
}

export default CompareDocuments;