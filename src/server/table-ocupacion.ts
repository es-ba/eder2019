"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function ocupacion(context:TableContext):TableDefinition {
    var isAdmin=context.user.rol==='admin';
    var isProcesamiento=context.user.rol==='procesamiento';
    var hasProcesamientoPermision=isProcesamiento || isAdmin;
    return {
        name: 'ocupacion',
        elementName: 'ocupacion',
        editable: hasProcesamientoPermision,
        fields: [
            { name: "ocupacion"      , typeName: "integer" },
            { name: "descripcion"   , typeName: "text" , isName:true},
        ],
        primaryKey: ['ocupacion'],
        detailTables: [
        ],
    };
}
