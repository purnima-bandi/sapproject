sap.ui.define([
 "sap/ui/core/mvc/Controller"
], function (Controller) {

"use strict";

return Controller.extend("project1.controller.Detail", {

 onInit: function () {

  var oRouter = this.getOwnerComponent().getRouter();

  oRouter.getRoute("detail")
   .attachPatternMatched(this._onObjectMatched, this);

 },

 _onObjectMatched: function (oEvent) {

  var sIndex =
   oEvent.getParameter("arguments").index;

  var sPath = "/Products/" + sIndex;

  this.getView().bindElement({
   path: sPath
  });

 },

 onBack: function () {

  this.getOwnerComponent()
   .getRouter()
   .navTo("main");

 }

});

});