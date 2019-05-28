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
        ],
        primaryKey: ['cohorte'],
        detailTables: [
            {table:'cupos', fields:['cohorte'], abr:'C'}
        ],
    };
}
