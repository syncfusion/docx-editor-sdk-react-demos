import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { documenteditorRoutes } from '../document-editor/documenteditor-routes';


export const routes = (
    <HashRouter>
        <Routes>
        {documenteditorRoutes}

            <Route path= '/' element={<Navigate replace to="fluent2/document-editor/default" />} />
        </Routes>
    </HashRouter>
)

export const category: any = {"document-editor": {"default":{"name":"Default Functionalities","category":"Document Editor"},"bindUI-to-document":{"name":"Bind UI To Document","category":"Document Editor"},"ai-writing-assists":{"name":"Writing Assist","category":"Smart AI Solutions"},"ai-smart-editors":{"name":"Smart Editor","category":"Smart AI Solutions"},"document-list":{"name":"Document List","category":"File Management"},"mail-merge":{"name":"Mail Merge","category":"Mail Merge"},"comments":{"name":"Comments","category":"Review"},"track-changes":{"name":"Track Changes","category":"Review"},"compare-documents":{"name":"Compare Documents","category":"Review"},"spell-check":{"name":"Spell Checking","category":"Review"},"document-protection":{"name":"Document Protection","category":"Security"},"ribbon-customization":{"name":"Ribbon Customization","category":"Customization"},"custom-context-menu":{"name":"Custom Context Menu","category":"Customization"},"auto-save":{"name":"Auto Save","category":"Customization"},"toolbar-customization":{"name":"Toolbar Customization","category":"Customization"},"colorpicker-customization":{"name":"Color Picker Customization","category":"Customization"},"right-to-left":{"name":"Right To Left","category":"RTL"},"print":{"name":"Print","category":"Exporting"},"advanced-exporting":{"name":"Advanced Exporting","category":"Exporting"},"table-of-contents":{"name":"Table of Contents","category":"References"},"notes":{"name":"Footnotes and Endnotes","category":"References"},"autoshapes":{"name":"Auto Shapes","category":"Shapes"},"web-layout":{"name":"Web Layout","category":"View"},"ruler":{"name":"Ruler","category":"View"},"heading-navigation":{"name":"Heading Navigation","category":"View"},"content-navigation":{"name":"Content Navigation","category":"View"},"character-formatting":{"name":"Character Formatting","category":"Editing Features"},"paragraph-formatting":{"name":"Paragraph Formatting","category":"Editing Features"},"styles":{"name":"Styles","category":"Editing Features"},"bullets-and-numbering":{"name":"Bullets and Numbering","category":"Editing Features"},"links-and-bookmarks":{"name":"Hyperlinks and Bookmarks","category":"Editing Features"},"table-formatting":{"name":"Table Formatting","category":"Editing Features"},"section-formatting":{"name":"Section Formatting","category":"Editing Features"},"headers-and-footers":{"name":"Headers and Footers","category":"Editing Features"},"form-fields":{"name":"Form Fields","category":"Editing Features"},"multiple-columns":{"name":"Multiple Columns","category":"Editing Features"},"insert-templates":{"name":"Insert Templates","category":"Editing Features"},"chart":{"name":"Chart Preservation","category":"Charts"},"defaultSample":"document-editor/default"}
}
export const apiList: any = {};
