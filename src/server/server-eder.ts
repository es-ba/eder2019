"use strict";

import { emergeAppEder } from "./app-repsic";
import { emergeAppMetaEnc, emergeAppRelEnc, emergeAppOperativos, AppBackend} from "meta-enc";
import { emergeAppProcesamiento, emergeAppDatosExt, emergeAppConsistencias, emergeAppVarCal, Consistencia} from "procesamiento";

Consistencia.mainTD = 'hogares';
Consistencia.mainTDPK = 'id_caso'; // TODO: hacer esto dinámico en paquete consistencias
Consistencia.orderedIngresoTDNames = [Consistencia.mainTD, 'hogares_calculada', 'personas', 'personas_calculada'];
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