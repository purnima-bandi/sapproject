sap.ui.define([
 "sap/ui/core/UIComponent"
], function(UIComponent){

"use strict";

return UIComponent.extend("project1.Component", {

 metadata: {
  manifest: "json"
 },

 init: function () {

    UIComponent.prototype.init.apply(this, arguments);

    var oData = {
        Products: [
            { ProductID: "L001", ProductName: "Dell Inspiron 15", Quantity: 10, Price: 55000 },
            { ProductID: "L002", ProductName: "HP Pavilion 14", Quantity: 8, Price: 60000 },
            { ProductID: "L003", ProductName: "Lenovo ThinkPad E14", Quantity: 5, Price: 58000 },
            { ProductID: "L004", ProductName: "Apple MacBook Air M1", Quantity: 3, Price: 85000 },
            { ProductID: "L005", ProductName: "Acer Aspire 7", Quantity: 7, Price: 52000 }
        ]
    };

    var oModel = new sap.ui.model.json.JSONModel(oData);
    this.setModel(oModel);

    this.getRouter().initialize();
}

});

});
