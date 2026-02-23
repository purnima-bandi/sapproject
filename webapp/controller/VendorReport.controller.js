sap.ui.define([
 "sap/ui/core/mvc/Controller",
 "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel){

 return Controller.extend("project1.controller.VendorReport", {

 onInit: function(){

  var products =
  this.getOwnerComponent()
  .getModel()
  .getProperty("/Products");

  var vendorMap = {};

  products.forEach(function(p){

   var vendor = p.VendorName || "Unknown";

   var cost = p.Quantity * p.Price;

   var revenue = cost * 1.2;

   if(!vendorMap[vendor]){

    vendorMap[vendor] = {

     Vendor:vendor,
     Products:0,
     Cost:0,
     Revenue:0,
     Profit:0

    };

   }

   vendorMap[vendor].Products++;

   vendorMap[vendor].Cost += cost;

   vendorMap[vendor].Revenue += revenue;

   vendorMap[vendor].Profit =
    vendorMap[vendor].Revenue -
    vendorMap[vendor].Cost;

  });

  var vendorReport =
   Object.values(vendorMap);

  var model =
   new JSONModel({
    VendorReport:vendorReport
   });

  this.getView().setModel(model);

 },

 onBack:function(){

  this.getView().getParent().back();

 }

 });

});
