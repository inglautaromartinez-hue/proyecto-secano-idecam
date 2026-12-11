# Proyecto Secano · IDECAM

Visor web del Colegio de Agrimensura de Mendoza para la consulta del relevamiento del Proyecto Secano. El mapa carga el catálogo histórico de 500 parcelas y las incorporaciones de las entregas de octubre y noviembre de 2026. El buscador admite nomenclatura y número de plano.

## Corte del 11 de diciembre de 2026

| Entrega | NC distintas | Incorporadas | Ya en el visor | Pendientes | Fuera de la selección para subir |
| --- | ---: | ---: | ---: | ---: | ---: |
| Octubre | 195 | 75 | 31 | 57 | 32 |
| Noviembre | 81 | 53 | 1 | 27 | 0 |

La NC que ya figuraba en el visor en noviembre también se entregó en octubre. El cierre reúne 628 registros únicos, de los cuales 627 tienen polígono y uno conserva la localización puntual histórica.

Para octubre se utilizaron las capas finales de la carpeta `subir`. Para noviembre se tomaron las entregas de los cuatro operadores, incluida la capa final `Parcelas_Alvear_Noviembre` de Russo. Se cotejaron NC, plano, geometría y superposiciones con el catálogo del visor y se consultaron las capas departamentales del WFS de IDECAM por nomenclatura. En siete altas se utilizó la geometría publicada en el WFS para la misma NC y plano. Se reservaron para revisión los cruces que cubren más del 10 % de la parcela menor y que persisten al retirar dos metros del borde de ambos polígonos. Esta tolerancia se usó para comparar las entregas entre sí y con el catálogo histórico. El indicador interno de verificación conserva el visado de origen o el cotejo coincidente de NC, plano y polígono en WFS.

El criterio de visualización del proyecto asigna los valores 0 y vacío de SUPLETA a **Con título** y el valor 1 a **Supletorio**. Quedaron pendientes las entregas con código 2, los casos con identificación o localización incierta y los que requieren conciliación cartográfica. La superficie del panel suma las áreas de las geometrías visibles.

Aplicación construida con Vite y MapLibre GL JS.
