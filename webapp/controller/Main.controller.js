sap.ui.define([
 "sap/ui/core/mvc/Controller",
 "sap/m/Dialog",
 "sap/m/Input",
 "sap/m/Button",
 "sap/m/MessageBox",
 "sap/m/VBox",
 "sap/m/Label"
], function(
 Controller,
 Dialog,
 Input,
 Button,
 MessageBox,
 VBox,
 Label
){

"use strict";

return Controller.extend("project1.controller.Main", {

/* ============================= */
/* INIT */
/* ============================= */

onInit: function(){

 var oModel = this.getOwnerComponent().getModel();

 if (oModel) {
  this.checkAlerts();
 }

},

/* ============================= */
/* ITEM PRESS (IMPORTANT) */
/* ============================= */

onItemPress: function(oEvent){

 var sPath = oEvent.getSource()
  .getBindingContext()
  .getPath();     // Example: /Products/1

 var sIndex = sPath.split("/")[2];

 this.getOwnerComponent()
  .getRouter()
  .navTo("detail", {
   index: sIndex
  });

},

/* ============================= */
/* ALERT VALIDATION */
/* ============================= */

checkAlerts: function(){

 var oModel = this.getOwnerComponent().getModel();
 if (!oModel) return;

 var data = oModel.getProperty("/Products") || [];

 if(data.length === 0){
  MessageBox.information(
   "Your warehouse is empty add the products"
  );
 }

 if(data.length === 10){
  MessageBox.warning(
   "You have 10 products in your warehouse"
  );
 }

},

/* ============================= */
/* ADD PRODUCT */
/* ============================= */

onAddProduct: function(){

 var that = this;
 var oModel = this.getOwnerComponent().getModel();

 if (!oModel){
  MessageBox.error("Model not loaded");
  return;
 }

 var data = oModel.getProperty("/Products") || [];

 if(data.length >= 15){
  MessageBox.error("Maximum 15 products allowed");
  return;
 }

 var idInput = new Input();
 var nameInput = new Input();
 var qtyInput = new Input({ type:"Number" });
 var priceInput = new Input({ type:"Number" });

 var dialog = new Dialog({

  title: "Add Product",

  content: new VBox({
   items:[
    new Label({text:"Product ID"}), idInput,
    new Label({text:"Product Name"}), nameInput,
    new Label({text:"Quantity"}), qtyInput,
    new Label({text:"Price"}), priceInput
   ]
  }),

  beginButton: new Button({
   text:"Save",
   press:function(){

    if(!idInput.getValue() ||
       !nameInput.getValue() ||
       !qtyInput.getValue() ||
       !priceInput.getValue()){

     MessageBox.error("All fields required");
     return;
    }

    data.push({
     ProductID: idInput.getValue(),
     ProductName: nameInput.getValue(),
     Quantity: parseInt(qtyInput.getValue()),
     Price: parseFloat(priceInput.getValue())
    });

    oModel.setProperty("/Products", data);

    dialog.close();
    that.checkAlerts();
   }
  }),

  endButton: new Button({
   text:"Cancel",
   press:function(){
    dialog.close();
   }
  })

 });

 dialog.open();

}

});

});