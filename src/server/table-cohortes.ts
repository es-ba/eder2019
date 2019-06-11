"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function cohortes(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'cohortes',
        elementName: 'cohorte',
        editable: admin,
        fields: [
            { name: "cohorte"      , typeName: "text" },
            { name: "rango_edad"   , typeName: "text" , isName:true},
        ],
        primaryKey: ['cohorte'],
        detailTables: [
            {table:'cuotas', fields:['cohorte'], abr:'C'}
        ],
    };
}
