// Build-time patch for @syncfusion/ej2-navigations Tab.
// refreshActiveTabBorder() searches the whole tab element for an active popup item.
// When the tab hosts a Document Editor (which has its own ribbon/toolbar popup items),
// that query matches the editor's items and Tab.select() throws. Scope it to the tab header.
module.exports = function (source) {
    const from = "select('.' + CLS_TB_ITEM + '.' + CLS_TB_POPUP + '.' + CLS_ACTIVE, this.element)";
    const to = "select('.' + CLS_TB_ITEM + '.' + CLS_TB_POPUP + '.' + CLS_ACTIVE, this.getTabHeader())";
    if (!source.includes(from)) {
        this.emitWarning(new Error('tab-nested-fix: pattern not found; the patch is no longer needed or the library changed'));
        return source;
    }
    return source.split(from).join(to);
};
