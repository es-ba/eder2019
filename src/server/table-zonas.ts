"use strict";

import {TableDefinition, TableContext} from "./types-eder";

export function zonas(context:TableContext):TableDefinition {
    var admin = context.user.rol === 'admin';
    return {
        name: 'zonas',
        elementName: 'zona',
        editable: admin,
        fields: [
            { name: "zona"      , typeName: "text" },
            { name: "nombre"    , typeName: "text" },
        ],
        primaryKey: ['zona'],
        detailTables: [
            {table:'cupos', fields:['zona'], abr:'C'}
        ],
    };
}
