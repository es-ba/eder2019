"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function rama(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
        name: 'rama',
        elementName: 'rama',
        editable: hasProcesamientoPermision,
        fields: [
            { name: "rama"      , typeName: "integer" },
            { name: "descripcion"   , typeName: "text" , isName:true},
        ],
        primaryKey: ['rama'],
        detailTables: [
        ],
    };
}




