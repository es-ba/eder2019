"use strict";

import { emergeAppEder } from "./app-eder";
import { emergeAppMetaEnc, emergeAppRelEnc, emergeAppOperativos, AppBackend} from "meta-enc";
import { emergeAppProcesamiento, emergeAppDatosExt, emergeAppConsistencias, emergeAppVarCal, Consistencia} from "procesamiento";

Consistencia.mainTD = 'hogares';
Consistencia.mainTDPK = 'id_caso'; // TODO: hacer esto dinámico en paquete consistencias
Consistencia.orderedIngresoTDNames = [
    Consistencia.mainTD, 'hogares_calculada', 
    'personas', 'personas_calculada', 
    'visitas_hogar', 'visitas_hogar_calculada',
    'conyuges', 'conyuges_calculada',
    'hijos', 'hijos_calculada',
    'visitas_personas', 'visitas_personas_calculada',
    'annios_personas', 'annios_personas_calculada',
    'annios_conyuges', 'annios_conyuges_calculada',
    'annios_hijos', 'annios_hijos_calculada',
];
Consistencia.orderedReferencialesTDNames = ['supervision', 'recorridos','supervision_calculada'];

var AppEder = emergeAppEder(
    emergeAppProcesamiento(
        emergeAppConsistencias(
            emergeAppDatosExt(
                emergeAppMetaEnc(
                    emergeAppRelEnc(
                        emergeAppVarCal(
                            emergeAppOperativos(AppBackend)
                        )
                    )
                )
            )
        )
    )
);

new AppEder().start();