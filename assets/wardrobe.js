/* Catálogo editable del vestidor de Daya — versión 0.16.
 * 50 peinados, 20 accesorios de cabello, 10 camisas, 16 collares, 11 partes de abajo, 10 medias, 6 pares de zapatos y 7 bolsas.
 * Cada item: {id:"id-unico",label:"Nombre",src:"assets/wardrobe/item.webp",
 * thumbnail:"assets/wardrobe/miniatura.webp", backSrc:"assets/wardrobe/pelo-trasero.webp"}
 * thumbnail y backSrc son opcionales; backSrc se usa con peinados que tienen parte trasera.
 * Las capas transparentes deben medir 832×1248 y coincidir con las coordenadas de avatar-base.webp.
 * Las bolsas se combinan con todas las prendas.
 */
window.DAYA_WARDROBE={
 hair:[
  {
    "id": "01_amiga_infancia",
    "label": "Amiga de infancia",
    "src": "assets/wardrobe/hair/01_amiga_infancia/01_amiga_infancia_delante.png",
    "backSrc": "assets/wardrobe/hair/01_amiga_infancia/01_amiga_infancia_detras.png",
    "thumbnail": "assets/wardrobe/hair/01_amiga_infancia/01_amiga_infancia_icono.png"
  },
  {
    "id": "02_fujoshi",
    "label": "Fujoshi",
    "src": "assets/wardrobe/hair/02_fujoshi/02_fujoshi_delante.png",
    "backSrc": "assets/wardrobe/hair/02_fujoshi/02_fujoshi_detras.png",
    "thumbnail": "assets/wardrobe/hair/02_fujoshi/02_fujoshi_icono.png"
  },
  {
    "id": "03_pixie_desfilado",
    "label": "Pixie desfilado",
    "src": "assets/wardrobe/hair/03_pixie_desfilado/03_pixie_desfilado_delante.png",
    "backSrc": "assets/wardrobe/hair/03_pixie_desfilado/03_pixie_desfilado_detras.png",
    "thumbnail": "assets/wardrobe/hair/03_pixie_desfilado/03_pixie_desfilado_icono.png"
  },
  {
    "id": "04_vibora_mono_alto",
    "label": "Víbora · moño alto",
    "src": "assets/wardrobe/hair/04_vibora_mono_alto/04_vibora_mono_alto_delante.png",
    "backSrc": "assets/wardrobe/hair/04_vibora_mono_alto/04_vibora_mono_alto_detras.png",
    "thumbnail": "assets/wardrobe/hair/04_vibora_mono_alto/04_vibora_mono_alto_icono.png"
  },
  {
    "id": "05_chica_accion",
    "label": "Chica de acción",
    "src": "assets/wardrobe/hair/05_chica_accion/05_chica_accion_delante.png",
    "backSrc": "assets/wardrobe/hair/05_chica_accion/05_chica_accion_detras.png",
    "thumbnail": "assets/wardrobe/hair/05_chica_accion/05_chica_accion_icono.png"
  },
  {
    "id": "06_chica_del_equipo",
    "label": "Chica del equipo",
    "src": "assets/wardrobe/hair/06_chica_del_equipo/06_chica_del_equipo_delante.png",
    "backSrc": "assets/wardrobe/hair/06_chica_del_equipo/06_chica_del_equipo_detras.png",
    "thumbnail": "assets/wardrobe/hair/06_chica_del_equipo/06_chica_del_equipo_icono.png"
  },
  {
    "id": "07_nana_punk",
    "label": "Nana punk",
    "src": "assets/wardrobe/hair/07_nana_punk/07_nana_punk_delante.png",
    "backSrc": "assets/wardrobe/hair/07_nana_punk/07_nana_punk_detras.png",
    "thumbnail": "assets/wardrobe/hair/07_nana_punk/07_nana_punk_icono.png"
  },
  {
    "id": "08_flequillo_luchadora",
    "label": "Flequillo luchadora",
    "src": "assets/wardrobe/hair/08_flequillo_luchadora/08_flequillo_luchadora_delante.png",
    "backSrc": "assets/wardrobe/hair/08_flequillo_luchadora/08_flequillo_luchadora_detras.png",
    "thumbnail": "assets/wardrobe/hair/08_flequillo_luchadora/08_flequillo_luchadora_icono.png"
  },
  {
    "id": "09_tomboy_clasico",
    "label": "Tomboy clásico",
    "src": "assets/wardrobe/hair/09_tomboy_clasico/09_tomboy_clasico_delante.png",
    "backSrc": "assets/wardrobe/hair/09_tomboy_clasico/09_tomboy_clasico_detras.png",
    "thumbnail": "assets/wardrobe/hair/09_tomboy_clasico/09_tomboy_clasico_icono.png"
  },
  {
    "id": "10_club_ocultismo",
    "label": "Club de ocultismo",
    "src": "assets/wardrobe/hair/10_club_ocultismo/10_club_ocultismo_delante.png",
    "backSrc": "assets/wardrobe/hair/10_club_ocultismo/10_club_ocultismo_detras.png",
    "thumbnail": "assets/wardrobe/hair/10_club_ocultismo/10_club_ocultismo_icono.png"
  },
  {
    "id": "11_interes_romantico",
    "label": "Interés romántico",
    "src": "assets/wardrobe/hair/11_interes_romantico/11_interes_romantico_delante.png",
    "backSrc": "assets/wardrobe/hair/11_interes_romantico/11_interes_romantico_detras.png",
    "thumbnail": "assets/wardrobe/hair/11_interes_romantico/11_interes_romantico_icono.png"
  },
  {
    "id": "12_mejor_amiga",
    "label": "Mejor amiga",
    "src": "assets/wardrobe/hair/12_mejor_amiga/12_mejor_amiga_delante.png",
    "backSrc": "assets/wardrobe/hair/12_mejor_amiga/12_mejor_amiga_detras.png",
    "thumbnail": "assets/wardrobe/hair/12_mejor_amiga/12_mejor_amiga_icono.png"
  },
  {
    "id": "13_lockheart",
    "label": "Lockheart",
    "src": "assets/wardrobe/hair/13_lockheart/13_lockheart_delante.png",
    "backSrc": "assets/wardrobe/hair/13_lockheart/13_lockheart_detras.png",
    "thumbnail": "assets/wardrobe/hair/13_lockheart/13_lockheart_icono.png"
  },
  {
    "id": "14_protagonista_shoujo_1",
    "label": "Protagonista shoujo 1",
    "src": "assets/wardrobe/hair/14_protagonista_shoujo_1/14_protagonista_shoujo_1_delante.png",
    "backSrc": "assets/wardrobe/hair/14_protagonista_shoujo_1/14_protagonista_shoujo_1_detras.png",
    "thumbnail": "assets/wardrobe/hair/14_protagonista_shoujo_1/14_protagonista_shoujo_1_icono.png"
  },
  {
    "id": "15_protagonista_shoujo_2",
    "label": "Protagonista shoujo 2",
    "src": "assets/wardrobe/hair/15_protagonista_shoujo_2/15_protagonista_shoujo_2_delante.png",
    "backSrc": "assets/wardrobe/hair/15_protagonista_shoujo_2/15_protagonista_shoujo_2_detras.png",
    "thumbnail": "assets/wardrobe/hair/15_protagonista_shoujo_2/15_protagonista_shoujo_2_icono.png"
  },
  {
    "id": "16_protagonista_shoujo_3",
    "label": "Protagonista shoujo 3",
    "src": "assets/wardrobe/hair/16_protagonista_shoujo_3/16_protagonista_shoujo_3_delante.png",
    "backSrc": "assets/wardrobe/hair/16_protagonista_shoujo_3/16_protagonista_shoujo_3_detras.png",
    "thumbnail": "assets/wardrobe/hair/16_protagonista_shoujo_3/16_protagonista_shoujo_3_icono.png"
  },
  {
    "id": "17_asistente_misteriosa",
    "label": "Asistente misteriosa",
    "src": "assets/wardrobe/hair/17_asistente_misteriosa/17_asistente_misteriosa_delante.png",
    "backSrc": "assets/wardrobe/hair/17_asistente_misteriosa/17_asistente_misteriosa_detras.png",
    "thumbnail": "assets/wardrobe/hair/17_asistente_misteriosa/17_asistente_misteriosa_icono.png"
  },
  {
    "id": "18_onee_san",
    "label": "Onee-san",
    "src": "assets/wardrobe/hair/18_onee_san/18_onee_san_delante.png",
    "backSrc": "assets/wardrobe/hair/18_onee_san/18_onee_san_detras.png",
    "thumbnail": "assets/wardrobe/hair/18_onee_san/18_onee_san_icono.png"
  },
  {
    "id": "19_secretaria_villana",
    "label": "Secretaria villana",
    "src": "assets/wardrobe/hair/19_secretaria_villana/19_secretaria_villana_delante.png",
    "backSrc": "assets/wardrobe/hair/19_secretaria_villana/19_secretaria_villana_detras.png",
    "thumbnail": "assets/wardrobe/hair/19_secretaria_villana/19_secretaria_villana_icono.png"
  },
  {
    "id": "20_tomboy_deluxe",
    "label": "Tomboy deluxe",
    "src": "assets/wardrobe/hair/20_tomboy_deluxe/20_tomboy_deluxe_delante.png",
    "backSrc": "assets/wardrobe/hair/20_tomboy_deluxe/20_tomboy_deluxe_detras.png",
    "thumbnail": "assets/wardrobe/hair/20_tomboy_deluxe/20_tomboy_deluxe_icono.png"
  },
  {
    "id": "21_rizos_voluminosos",
    "label": "Rizos voluminosos",
    "src": "assets/wardrobe/hair/21_rizos_voluminosos/21_rizos_voluminosos_delante.png",
    "backSrc": "assets/wardrobe/hair/21_rizos_voluminosos/21_rizos_voluminosos_detras.png",
    "thumbnail": "assets/wardrobe/hair/21_rizos_voluminosos/21_rizos_voluminosos_icono.png"
  },
  {
    "id": "22_flequillo_gyaru",
    "label": "Flequillo gyaru",
    "src": "assets/wardrobe/hair/22_flequillo_gyaru/22_flequillo_gyaru_delante.png",
    "backSrc": "assets/wardrobe/hair/22_flequillo_gyaru/22_flequillo_gyaru_detras.png",
    "thumbnail": "assets/wardrobe/hair/22_flequillo_gyaru/22_flequillo_gyaru_icono.png"
  },
  {
    "id": "23_lider_popular",
    "label": "Líder popular",
    "src": "assets/wardrobe/hair/23_lider_popular/23_lider_popular_delante.png",
    "backSrc": "assets/wardrobe/hair/23_lider_popular/23_lider_popular_detras.png",
    "thumbnail": "assets/wardrobe/hair/23_lider_popular/23_lider_popular_icono.png"
  },
  {
    "id": "24_mullet_yanki",
    "label": "Mullet yanki",
    "src": "assets/wardrobe/hair/24_mullet_yanki/24_mullet_yanki_delante.png",
    "backSrc": "assets/wardrobe/hair/24_mullet_yanki/24_mullet_yanki_detras.png",
    "thumbnail": "assets/wardrobe/hair/24_mullet_yanki/24_mullet_yanki_icono.png"
  },
  {
    "id": "25_lacio_largo_raya",
    "label": "Lacio largo · raya",
    "src": "assets/wardrobe/hair/25_lacio_largo_raya/25_lacio_largo_raya_delante.png",
    "backSrc": "assets/wardrobe/hair/25_lacio_largo_raya/25_lacio_largo_raya_detras.png",
    "thumbnail": "assets/wardrobe/hair/25_lacio_largo_raya/25_lacio_largo_raya_icono.png"
  },
  {
    "id": "26_hime_cut",
    "label": "Hime cut",
    "src": "assets/wardrobe/hair/26_hime_cut/26_hime_cut_delante.png",
    "backSrc": "assets/wardrobe/hair/26_hime_cut/26_hime_cut_detras.png",
    "thumbnail": "assets/wardrobe/hair/26_hime_cut/26_hime_cut_icono.png"
  },
  {
    "id": "27_ondas_elegantes",
    "label": "Ondas elegantes",
    "src": "assets/wardrobe/hair/27_ondas_elegantes/27_ondas_elegantes_delante.png",
    "backSrc": "assets/wardrobe/hair/27_ondas_elegantes/27_ondas_elegantes_detras.png",
    "thumbnail": "assets/wardrobe/hair/27_ondas_elegantes/27_ondas_elegantes_icono.png"
  },
  {
    "id": "28_tsundere_tirabuzones",
    "label": "Tsundere · tirabuzones",
    "src": "assets/wardrobe/hair/28_tsundere_tirabuzones/28_tsundere_tirabuzones_delante.png",
    "backSrc": "assets/wardrobe/hair/28_tsundere_tirabuzones/28_tsundere_tirabuzones_detras.png",
    "thumbnail": "assets/wardrobe/hair/28_tsundere_tirabuzones/28_tsundere_tirabuzones_icono.png"
  },
  {
    "id": "29_wolf_cut_rebelde",
    "label": "Wolf cut rebelde",
    "src": "assets/wardrobe/hair/29_wolf_cut_rebelde/29_wolf_cut_rebelde_delante.png",
    "backSrc": "assets/wardrobe/hair/29_wolf_cut_rebelde/29_wolf_cut_rebelde_detras.png",
    "thumbnail": "assets/wardrobe/hair/29_wolf_cut_rebelde/29_wolf_cut_rebelde_icono.png"
  },
  {
    "id": "30_princesa_fantasia",
    "label": "Princesa fantasía",
    "src": "assets/wardrobe/hair/30_princesa_fantasia/30_princesa_fantasia_delante.png",
    "backSrc": "assets/wardrobe/hair/30_princesa_fantasia/30_princesa_fantasia_detras.png",
    "thumbnail": "assets/wardrobe/hair/30_princesa_fantasia/30_princesa_fantasia_icono.png"
  },
  {
    "id": "31_profe_divertida",
    "label": "Profe divertida",
    "src": "assets/wardrobe/hair/31_profe_divertida/31_profe_divertida_delante.png",
    "backSrc": "assets/wardrobe/hair/31_profe_divertida/31_profe_divertida_detras.png",
    "thumbnail": "assets/wardrobe/hair/31_profe_divertida/31_profe_divertida_icono.png"
  },
  {
    "id": "32_directora",
    "label": "Directora",
    "src": "assets/wardrobe/hair/32_directora/32_directora_delante.png",
    "backSrc": "assets/wardrobe/hair/32_directora/32_directora_detras.png",
    "thumbnail": "assets/wardrobe/hair/32_directora/32_directora_icono.png"
  },
  {
    "id": "33_nina_rica",
    "label": "Niña rica",
    "src": "assets/wardrobe/hair/33_nina_rica/33_nina_rica_delante.png",
    "backSrc": "assets/wardrobe/hair/33_nina_rica/33_nina_rica_detras.png",
    "thumbnail": "assets/wardrobe/hair/33_nina_rica/33_nina_rica_icono.png"
  },
  {
    "id": "34_ondas_maduras",
    "label": "Ondas maduras",
    "src": "assets/wardrobe/hair/34_ondas_maduras/34_ondas_maduras_delante.png",
    "backSrc": "assets/wardrobe/hair/34_ondas_maduras/34_ondas_maduras_detras.png",
    "thumbnail": "assets/wardrobe/hair/34_ondas_maduras/34_ondas_maduras_icono.png"
  },
  {
    "id": "35_recogido_festival",
    "label": "Recogido festival",
    "src": "assets/wardrobe/hair/35_recogido_festival/35_recogido_festival_delante.png",
    "backSrc": "assets/wardrobe/hair/35_recogido_festival/35_recogido_festival_detras.png",
    "thumbnail": "assets/wardrobe/hair/35_recogido_festival/35_recogido_festival_icono.png"
  },
  {
    "id": "36_recogido_baile",
    "label": "Recogido baile",
    "src": "assets/wardrobe/hair/36_recogido_baile/36_recogido_baile_delante.png",
    "backSrc": "assets/wardrobe/hair/36_recogido_baile/36_recogido_baile_detras.png",
    "thumbnail": "assets/wardrobe/hair/36_recogido_baile/36_recogido_baile_icono.png"
  },
  {
    "id": "37_madre_malvada",
    "label": "Madre malvada",
    "src": "assets/wardrobe/hair/37_madre_malvada/37_madre_malvada_delante.png",
    "backSrc": "assets/wardrobe/hair/37_madre_malvada/37_madre_malvada_detras.png",
    "thumbnail": "assets/wardrobe/hair/37_madre_malvada/37_madre_malvada_icono.png"
  },
  {
    "id": "38_coleta_lateral_1",
    "label": "Coleta lateral 1",
    "src": "assets/wardrobe/hair/38_coleta_lateral_1/38_coleta_lateral_1_delante.png",
    "backSrc": "assets/wardrobe/hair/38_coleta_lateral_1/38_coleta_lateral_1_detras.png",
    "thumbnail": "assets/wardrobe/hair/38_coleta_lateral_1/38_coleta_lateral_1_icono.png"
  },
  {
    "id": "39_coleta_lateral_2",
    "label": "Coleta lateral 2",
    "src": "assets/wardrobe/hair/39_coleta_lateral_2/39_coleta_lateral_2_delante.png",
    "backSrc": "assets/wardrobe/hair/39_coleta_lateral_2/39_coleta_lateral_2_detras.png",
    "thumbnail": "assets/wardrobe/hair/39_coleta_lateral_2/39_coleta_lateral_2_icono.png"
  },
  {
    "id": "40_coleta_lateral_3",
    "label": "Coleta lateral 3",
    "src": "assets/wardrobe/hair/40_coleta_lateral_3/40_coleta_lateral_3_delante.png",
    "backSrc": "assets/wardrobe/hair/40_coleta_lateral_3/40_coleta_lateral_3_detras.png",
    "thumbnail": "assets/wardrobe/hair/40_coleta_lateral_3/40_coleta_lateral_3_icono.png"
  },
  {
    "id": "41_trenza_guerrera",
    "label": "Trenza guerrera",
    "src": "assets/wardrobe/hair/41_trenza_guerrera/41_trenza_guerrera_delante.png",
    "backSrc": "assets/wardrobe/hair/41_trenza_guerrera/41_trenza_guerrera_detras.png",
    "thumbnail": "assets/wardrobe/hair/41_trenza_guerrera/41_trenza_guerrera_icono.png"
  },
  {
    "id": "42_estudiante_extranjera",
    "label": "Estudiante extranjera",
    "src": "assets/wardrobe/hair/42_estudiante_extranjera/42_estudiante_extranjera_delante.png",
    "backSrc": "assets/wardrobe/hair/42_estudiante_extranjera/42_estudiante_extranjera_detras.png",
    "thumbnail": "assets/wardrobe/hair/42_estudiante_extranjera/42_estudiante_extranjera_icono.png"
  },
  {
    "id": "43_coleta_jardin",
    "label": "Coleta jardín",
    "src": "assets/wardrobe/hair/43_coleta_jardin/43_coleta_jardin_delante.png",
    "backSrc": "assets/wardrobe/hair/43_coleta_jardin/43_coleta_jardin_detras.png",
    "thumbnail": "assets/wardrobe/hair/43_coleta_jardin/43_coleta_jardin_icono.png"
  },
  {
    "id": "44_meganekko",
    "label": "Meganekko",
    "src": "assets/wardrobe/hair/44_meganekko/44_meganekko_delante.png",
    "backSrc": "assets/wardrobe/hair/44_meganekko/44_meganekko_detras.png",
    "thumbnail": "assets/wardrobe/hair/44_meganekko/44_meganekko_icono.png"
  },
  {
    "id": "45_meganekko_moe",
    "label": "Meganekko moe",
    "src": "assets/wardrobe/hair/45_meganekko_moe/45_meganekko_moe_delante.png",
    "backSrc": "assets/wardrobe/hair/45_meganekko_moe/45_meganekko_moe_detras.png",
    "thumbnail": "assets/wardrobe/hair/45_meganekko_moe/45_meganekko_moe_icono.png"
  },
  {
    "id": "46_gemelas",
    "label": "Gemelas",
    "src": "assets/wardrobe/hair/46_gemelas/46_gemelas_delante.png",
    "backSrc": "assets/wardrobe/hair/46_gemelas/46_gemelas_detras.png",
    "thumbnail": "assets/wardrobe/hair/46_gemelas/46_gemelas_icono.png"
  },
  {
    "id": "47_alumna_modelo",
    "label": "Alumna modelo",
    "src": "assets/wardrobe/hair/47_alumna_modelo/47_alumna_modelo_delante.png",
    "backSrc": "assets/wardrobe/hair/47_alumna_modelo/47_alumna_modelo_detras.png",
    "thumbnail": "assets/wardrobe/hair/47_alumna_modelo/47_alumna_modelo_icono.png"
  },
  {
    "id": "48_coletas",
    "label": "Coletas",
    "src": "assets/wardrobe/hair/48_coletas/48_coletas_delante.png",
    "backSrc": "assets/wardrobe/hair/48_coletas/48_coletas_detras.png",
    "thumbnail": "assets/wardrobe/hair/48_coletas/48_coletas_icono.png"
  },
  {
    "id": "49_coletas_deluxe",
    "label": "Coletas deluxe",
    "src": "assets/wardrobe/hair/49_coletas_deluxe/49_coletas_deluxe_delante.png",
    "backSrc": "assets/wardrobe/hair/49_coletas_deluxe/49_coletas_deluxe_detras.png",
    "thumbnail": "assets/wardrobe/hair/49_coletas_deluxe/49_coletas_deluxe_icono.png"
  },
  {
    "id": "50_coletas_rizadas",
    "label": "Coletas rizadas",
    "src": "assets/wardrobe/hair/50_coletas_rizadas/50_coletas_rizadas_delante.png",
    "backSrc": "assets/wardrobe/hair/50_coletas_rizadas/50_coletas_rizadas_detras.png",
    "thumbnail": "assets/wardrobe/hair/50_coletas_rizadas/50_coletas_rizadas_icono.png"
  }
],
 hairAccessory:[
  {
    "id": "01_estrella_lunares_rosa",
    "label": "Broche Estrella Rosa con Lunares",
    "src": "assets/wardrobe/hairAccessory/01_estrella_lunares_rosa/01_estrella_lunares_rosa_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/01_estrella_lunares_rosa/01_estrella_lunares_rosa_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/01_estrella_lunares_rosa/01_estrella_lunares_rosa_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/01_estrella_lunares_rosa/01_estrella_lunares_rosa_lado_opuesto.png"
  },
  {
    "id": "02_estrella_lunares_negra",
    "label": "Broche Estrella Negra con Lunares",
    "src": "assets/wardrobe/hairAccessory/02_estrella_lunares_negra/02_estrella_lunares_negra_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/02_estrella_lunares_negra/02_estrella_lunares_negra_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/02_estrella_lunares_negra/02_estrella_lunares_negra_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/02_estrella_lunares_negra/02_estrella_lunares_negra_lado_opuesto.png"
  },
  {
    "id": "03_estrella_estrellitas_menta",
    "label": "Broche Estrella Menta Pastel",
    "src": "assets/wardrobe/hairAccessory/03_estrella_estrellitas_menta/03_estrella_estrellitas_menta_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/03_estrella_estrellitas_menta/03_estrella_estrellitas_menta_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/03_estrella_estrellitas_menta/03_estrella_estrellitas_menta_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/03_estrella_estrellitas_menta/03_estrella_estrellitas_menta_lado_opuesto.png"
  },
  {
    "id": "04_estrella_estrellitas_chocolate",
    "label": "Broche Estrella Chocolate",
    "src": "assets/wardrobe/hairAccessory/04_estrella_estrellitas_chocolate/04_estrella_estrellitas_chocolate_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/04_estrella_estrellitas_chocolate/04_estrella_estrellitas_chocolate_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/04_estrella_estrellitas_chocolate/04_estrella_estrellitas_chocolate_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/04_estrella_estrellitas_chocolate/04_estrella_estrellitas_chocolate_lado_opuesto.png"
  },
  {
    "id": "05_hebillas_leopardo_clasico",
    "label": "Par de Hebillas Leopardo Clásico",
    "src": "assets/wardrobe/hairAccessory/05_hebillas_leopardo_clasico/05_hebillas_leopardo_clasico_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/05_hebillas_leopardo_clasico/05_hebillas_leopardo_clasico_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/05_hebillas_leopardo_clasico/05_hebillas_leopardo_clasico_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/05_hebillas_leopardo_clasico/05_hebillas_leopardo_clasico_lado_opuesto.png"
  },
  {
    "id": "06_hebillas_leopardo_fucsia",
    "label": "Par de Hebillas Leopardo Fucsia",
    "src": "assets/wardrobe/hairAccessory/06_hebillas_leopardo_fucsia/06_hebillas_leopardo_fucsia_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/06_hebillas_leopardo_fucsia/06_hebillas_leopardo_fucsia_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/06_hebillas_leopardo_fucsia/06_hebillas_leopardo_fucsia_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/06_hebillas_leopardo_fucsia/06_hebillas_leopardo_fucsia_lado_opuesto.png"
  },
  {
    "id": "07_estrella_hueca_leopardo_beige",
    "label": "Estrella Calada Leopardo Beige",
    "src": "assets/wardrobe/hairAccessory/07_estrella_hueca_leopardo_beige/07_estrella_hueca_leopardo_beige_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/07_estrella_hueca_leopardo_beige/07_estrella_hueca_leopardo_beige_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/07_estrella_hueca_leopardo_beige/07_estrella_hueca_leopardo_beige_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/07_estrella_hueca_leopardo_beige/07_estrella_hueca_leopardo_beige_lado_opuesto.png"
  },
  {
    "id": "08_estrella_hueca_leopardo_rosa",
    "label": "Estrella Calada Leopardo Rosa",
    "src": "assets/wardrobe/hairAccessory/08_estrella_hueca_leopardo_rosa/08_estrella_hueca_leopardo_rosa_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/08_estrella_hueca_leopardo_rosa/08_estrella_hueca_leopardo_rosa_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/08_estrella_hueca_leopardo_rosa/08_estrella_hueca_leopardo_rosa_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/08_estrella_hueca_leopardo_rosa/08_estrella_hueca_leopardo_rosa_lado_opuesto.png"
  },
  {
    "id": "09_nota_musical_vichy_lila",
    "label": "Clip Corchea Vichy Lila con Moñito",
    "src": "assets/wardrobe/hairAccessory/09_nota_musical_vichy_lila/09_nota_musical_vichy_lila_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/09_nota_musical_vichy_lila/09_nota_musical_vichy_lila_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/09_nota_musical_vichy_lila/09_nota_musical_vichy_lila_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/09_nota_musical_vichy_lila/09_nota_musical_vichy_lila_lado_opuesto.png"
  },
  {
    "id": "10_clave_sol_audifonos_rosa",
    "label": "Clip Clave de Sol con Audífonos",
    "src": "assets/wardrobe/hairAccessory/10_clave_sol_audifonos_rosa/10_clave_sol_audifonos_rosa_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/10_clave_sol_audifonos_rosa/10_clave_sol_audifonos_rosa_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/10_clave_sol_audifonos_rosa/10_clave_sol_audifonos_rosa_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/10_clave_sol_audifonos_rosa/10_clave_sol_audifonos_rosa_lado_opuesto.png"
  },
  {
    "id": "11_corchea_doble_celeste",
    "label": "Clip Doble Corchea Celeste",
    "src": "assets/wardrobe/hairAccessory/11_corchea_doble_celeste/11_corchea_doble_celeste_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/11_corchea_doble_celeste/11_corchea_doble_celeste_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/11_corchea_doble_celeste/11_corchea_doble_celeste_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/11_corchea_doble_celeste/11_corchea_doble_celeste_lado_opuesto.png"
  },
  {
    "id": "12_corchea_doble_lunares_blanca",
    "label": "Clip Doble Corchea Blanca Lunares",
    "src": "assets/wardrobe/hairAccessory/12_corchea_doble_lunares_blanca/12_corchea_doble_lunares_blanca_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/12_corchea_doble_lunares_blanca/12_corchea_doble_lunares_blanca_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/12_corchea_doble_lunares_blanca/12_corchea_doble_lunares_blanca_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/12_corchea_doble_lunares_blanca/12_corchea_doble_lunares_blanca_lado_opuesto.png"
  },
  {
    "id": "13_mono_encaje_menta_clave_sol",
    "label": "Moño Encaje Menta con Clave de Sol",
    "src": "assets/wardrobe/hairAccessory/13_mono_encaje_menta_clave_sol/13_mono_encaje_menta_clave_sol_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/13_mono_encaje_menta_clave_sol/13_mono_encaje_menta_clave_sol_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/13_mono_encaje_menta_clave_sol/13_mono_encaje_menta_clave_sol_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/13_mono_encaje_menta_clave_sol/13_mono_encaje_menta_clave_sol_lado_opuesto.png"
  },
  {
    "id": "14_mono_encaje_rosa_clave_sol",
    "label": "Moño Encaje Rosa con Clave de Sol",
    "src": "assets/wardrobe/hairAccessory/14_mono_encaje_rosa_clave_sol/14_mono_encaje_rosa_clave_sol_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/14_mono_encaje_rosa_clave_sol/14_mono_encaje_rosa_clave_sol_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/14_mono_encaje_rosa_clave_sol/14_mono_encaje_rosa_clave_sol_icono.png",
    "oppositeSrc": "assets/wardrobe/hairAccessory/14_mono_encaje_rosa_clave_sol/14_mono_encaje_rosa_clave_sol_lado_opuesto.png"
  },
  {
    "id": "15_boina_rayas_estrellas",
    "label": "Boina Gris a Rayas con Estrellas",
    "src": "assets/wardrobe/hairAccessory/15_boina_rayas_estrellas/15_boina_rayas_estrellas_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/15_boina_rayas_estrellas/15_boina_rayas_estrellas_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/15_boina_rayas_estrellas/15_boina_rayas_estrellas_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/15_boina_rayas_estrellas/15_boina_rayas_estrellas_mascara_cabello.png"
  },
  {
    "id": "16_gorra_gatito_celeste",
    "label": "Gorra Orejas de Gato Celeste Pastel",
    "src": "assets/wardrobe/hairAccessory/16_gorra_gatito_celeste/16_gorra_gatito_celeste_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/16_gorra_gatito_celeste/16_gorra_gatito_celeste_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/16_gorra_gatito_celeste/16_gorra_gatito_celeste_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/16_gorra_gatito_celeste/16_gorra_gatito_celeste_mascara_cabello.png"
  },
  {
    "id": "17_gorra_gatito_negra",
    "label": "Gorra Orejas de Gato Negra Punk",
    "src": "assets/wardrobe/hairAccessory/17_gorra_gatito_negra/17_gorra_gatito_negra_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/17_gorra_gatito_negra/17_gorra_gatito_negra_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/17_gorra_gatito_negra/17_gorra_gatito_negra_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/17_gorra_gatito_negra/17_gorra_gatito_negra_mascara_cabello.png"
  },
  {
    "id": "18_gorra_conejito_gris",
    "label": "Gorra Gris con Orejas de Conejito",
    "src": "assets/wardrobe/hairAccessory/18_gorra_conejito_gris/18_gorra_conejito_gris_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/18_gorra_conejito_gris/18_gorra_conejito_gris_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/18_gorra_conejito_gris/18_gorra_conejito_gris_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/18_gorra_conejito_gris/18_gorra_conejito_gris_mascara_cabello.png"
  },
  {
    "id": "19_boina_vintage_cafe",
    "label": "Boina Vintage Café con Hebilla Dorada",
    "src": "assets/wardrobe/hairAccessory/19_boina_vintage_cafe/19_boina_vintage_cafe_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/19_boina_vintage_cafe/19_boina_vintage_cafe_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/19_boina_vintage_cafe/19_boina_vintage_cafe_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/19_boina_vintage_cafe/19_boina_vintage_cafe_mascara_cabello.png"
  },
  {
    "id": "20_gorra_capitan_cuero_negro",
    "label": "Gorra Capitán de Cuero Negro",
    "src": "assets/wardrobe/hairAccessory/20_gorra_capitan_cuero_negro/20_gorra_capitan_cuero_negro_delante.png",
    "backSrc": "assets/wardrobe/hairAccessory/20_gorra_capitan_cuero_negro/20_gorra_capitan_cuero_negro_detras.png",
    "thumbnail": "assets/wardrobe/hairAccessory/20_gorra_capitan_cuero_negro/20_gorra_capitan_cuero_negro_icono.png",
    "maskSrc": "assets/wardrobe/hairAccessory/20_gorra_capitan_cuero_negro/20_gorra_capitan_cuero_negro_mascara_cabello.png"
  }
],
 necklace:[
  {
    "id": "01_flor_resina_roja",
    "label": "Collar Flor Hueca de Resina Roja",
    "src": "assets/wardrobe/necklace/01_flor_resina_roja/01_flor_resina_roja_delante.png",
    "thumbnail": "assets/wardrobe/necklace/01_flor_resina_roja/01_flor_resina_roja_icono.png"
  },
  {
    "id": "02_flor_resina_rosa_malva",
    "label": "Collar Flor Hueca de Resina Rosa Malva",
    "src": "assets/wardrobe/necklace/02_flor_resina_rosa_malva/02_flor_resina_rosa_malva_delante.png",
    "thumbnail": "assets/wardrobe/necklace/02_flor_resina_rosa_malva/02_flor_resina_rosa_malva_icono.png"
  },
  {
    "id": "03_flor_resina_verde_matcha",
    "label": "Collar Flor Hueca de Resina Verde Matcha",
    "src": "assets/wardrobe/necklace/03_flor_resina_verde_matcha/03_flor_resina_verde_matcha_delante.png",
    "thumbnail": "assets/wardrobe/necklace/03_flor_resina_verde_matcha/03_flor_resina_verde_matcha_icono.png"
  },
  {
    "id": "04_flor_resina_celeste",
    "label": "Collar Flor Hueca de Resina Celeste",
    "src": "assets/wardrobe/necklace/04_flor_resina_celeste/04_flor_resina_celeste_delante.png",
    "thumbnail": "assets/wardrobe/necklace/04_flor_resina_celeste/04_flor_resina_celeste_icono.png"
  },
  {
    "id": "05_flor_resina_amarilla_miel",
    "label": "Collar Flor Hueca de Resina Amarilla Miel",
    "src": "assets/wardrobe/necklace/05_flor_resina_amarilla_miel/05_flor_resina_amarilla_miel_delante.png",
    "thumbnail": "assets/wardrobe/necklace/05_flor_resina_amarilla_miel/05_flor_resina_amarilla_miel_icono.png"
  },
  {
    "id": "06_flor_resina_blanca_cristal",
    "label": "Collar Flor Hueca de Resina Blanca Cristal",
    "src": "assets/wardrobe/necklace/06_flor_resina_blanca_cristal/06_flor_resina_blanca_cristal_delante.png",
    "thumbnail": "assets/wardrobe/necklace/06_flor_resina_blanca_cristal/06_flor_resina_blanca_cristal_icono.png"
  },
  {
    "id": "07_corazon_cristal_tornasol",
    "label": "Collar Corazón Cristal Tornasol (Aurora)",
    "src": "assets/wardrobe/necklace/07_corazon_cristal_tornasol/07_corazon_cristal_tornasol_delante.png",
    "thumbnail": "assets/wardrobe/necklace/07_corazon_cristal_tornasol/07_corazon_cristal_tornasol_icono.png"
  },
  {
    "id": "08_corazon_cristal_rosa",
    "label": "Collar Corazón Cristal Rosa Cuarzo",
    "src": "assets/wardrobe/necklace/08_corazon_cristal_rosa/08_corazon_cristal_rosa_delante.png",
    "thumbnail": "assets/wardrobe/necklace/08_corazon_cristal_rosa/08_corazon_cristal_rosa_icono.png"
  },
  {
    "id": "09_corazon_cristal_azul_zafiro",
    "label": "Collar Corazón Cristal Azul Zafiro",
    "src": "assets/wardrobe/necklace/09_corazon_cristal_azul_zafiro/09_corazon_cristal_azul_zafiro_delante.png",
    "thumbnail": "assets/wardrobe/necklace/09_corazon_cristal_azul_zafiro/09_corazon_cristal_azul_zafiro_icono.png"
  },
  {
    "id": "10_corazon_cristal_rojo_rubi",
    "label": "Collar Corazón Cristal Rojo Rubí",
    "src": "assets/wardrobe/necklace/10_corazon_cristal_rojo_rubi/10_corazon_cristal_rojo_rubi_delante.png",
    "thumbnail": "assets/wardrobe/necklace/10_corazon_cristal_rojo_rubi/10_corazon_cristal_rojo_rubi_icono.png"
  },
  {
    "id": "11_corazon_cristal_negro_onix",
    "label": "Collar Corazón Cristal Negro Ónix",
    "src": "assets/wardrobe/necklace/11_corazon_cristal_negro_onix/11_corazon_cristal_negro_onix_delante.png",
    "thumbnail": "assets/wardrobe/necklace/11_corazon_cristal_negro_onix/11_corazon_cristal_negro_onix_icono.png"
  },
  {
    "id": "12_estrella_lunares_clave_sol",
    "label": "Collar Estrella de Lunares y Clave de Sol",
    "src": "assets/wardrobe/necklace/12_estrella_lunares_clave_sol/12_estrella_lunares_clave_sol_delante.png",
    "thumbnail": "assets/wardrobe/necklace/12_estrella_lunares_clave_sol/12_estrella_lunares_clave_sol_icono.png"
  },
  {
    "id": "13_cuentas_marinas_pececito_azul",
    "label": "Collar Cuentas Marinas con Pececito Azul",
    "src": "assets/wardrobe/necklace/13_cuentas_marinas_pececito_azul/13_cuentas_marinas_pececito_azul_delante.png",
    "thumbnail": "assets/wardrobe/necklace/13_cuentas_marinas_pececito_azul/13_cuentas_marinas_pececito_azul_icono.png"
  },
  {
    "id": "14_macrame_manzana_verde",
    "label": "Collar Macramé Trinket con Manzana Verde",
    "src": "assets/wardrobe/necklace/14_macrame_manzana_verde/14_macrame_manzana_verde_delante.png",
    "thumbnail": "assets/wardrobe/necklace/14_macrame_manzana_verde/14_macrame_manzana_verde_icono.png"
  },
  {
    "id": "15_macrame_manzana_roja",
    "label": "Collar Macramé Trinket con Manzana Roja",
    "src": "assets/wardrobe/necklace/15_macrame_manzana_roja/15_macrame_manzana_roja_delante.png",
    "thumbnail": "assets/wardrobe/necklace/15_macrame_manzana_roja/15_macrame_manzana_roja_icono.png"
  },
  {
    "id": "16_bohemio_flor_ceramica_borlas",
    "label": "Collar Bohemio Flor Cerámica con Borlas",
    "src": "assets/wardrobe/necklace/16_bohemio_flor_ceramica_borlas/16_bohemio_flor_ceramica_borlas_delante.png",
    "thumbnail": "assets/wardrobe/necklace/16_bohemio_flor_ceramica_borlas/16_bohemio_flor_ceramica_borlas_icono.png"
  }
],
 top:[
  {
    "id": "01_abrigo_cuello_alto_negro",
    "label": "Abrigo Negro de Cuello Alto Asimétrico",
    "src": "assets/wardrobe/top/01_abrigo_cuello_alto_negro/01_abrigo_cuello_alto_negro_delante.png",
    "thumbnail": "assets/wardrobe/top/01_abrigo_cuello_alto_negro/01_abrigo_cuello_alto_negro_icono.png"
  },
  {
    "id": "02_top_rosa_manga_larga_grafico",
    "label": "Top Rosa Manga Larga Y2K con Gráfico",
    "src": "assets/wardrobe/top/02_top_rosa_manga_larga_grafico/02_top_rosa_manga_larga_grafico_delante.png",
    "thumbnail": "assets/wardrobe/top/02_top_rosa_manga_larga_grafico/02_top_rosa_manga_larga_grafico_icono.png"
  },
  {
    "id": "03_bolero_menta_camiseta_blanca",
    "label": "Bolero Menta Pastel sobre Camisola Blanca",
    "src": "assets/wardrobe/top/03_bolero_menta_camiseta_blanca/03_bolero_menta_camiseta_blanca_delante.png",
    "thumbnail": "assets/wardrobe/top/03_bolero_menta_camiseta_blanca/03_bolero_menta_camiseta_blanca_icono.png"
  },
  {
    "id": "04_halter_malva_argollas_panuelo",
    "label": "Top Halter Malva con Argollas y Pañuelo",
    "src": "assets/wardrobe/top/04_halter_malva_argollas_panuelo/04_halter_malva_argollas_panuelo_delante.png",
    "thumbnail": "assets/wardrobe/top/04_halter_malva_argollas_panuelo/04_halter_malva_argollas_panuelo_icono.png"
  },
  {
    "id": "05_camisola_menta_volantes_esmeralda",
    "label": "Camisola Babydoll Menta y Volantes Esmeralda",
    "src": "assets/wardrobe/top/05_camisola_menta_volantes_esmeralda/05_camisola_menta_volantes_esmeralda_delante.png",
    "thumbnail": "assets/wardrobe/top/05_camisola_menta_volantes_esmeralda/05_camisola_menta_volantes_esmeralda_icono.png"
  },
  {
    "id": "06_camiseta_rayas_rosa_encaje",
    "label": "Camiseta a Rayas Rosa Viejo con Encaje",
    "src": "assets/wardrobe/top/06_camiseta_rayas_rosa_encaje/06_camiseta_rayas_rosa_encaje_delante.png",
    "thumbnail": "assets/wardrobe/top/06_camiseta_rayas_rosa_encaje/06_camiseta_rayas_rosa_encaje_icono.png"
  },
  {
    "id": "07_top_gris_canale_lunares_mono",
    "label": "Top Gris Canalé con Lunares, Moño y Peplum",
    "src": "assets/wardrobe/top/07_top_gris_canale_lunares_mono/07_top_gris_canale_lunares_mono_delante.png",
    "thumbnail": "assets/wardrobe/top/07_top_gris_canale_lunares_mono/07_top_gris_canale_lunares_mono_icono.png"
  },
  {
    "id": "08_top_hombros_descubiertos_rayas_lazos",
    "label": "Top Hombros Descubiertos a Rayas con Lazos",
    "src": "assets/wardrobe/top/08_top_hombros_descubiertos_rayas_lazos/08_top_hombros_descubiertos_rayas_lazos_delante.png",
    "thumbnail": "assets/wardrobe/top/08_top_hombros_descubiertos_rayas_lazos/08_top_hombros_descubiertos_rayas_lazos_icono.png"
  },
  {
    "id": "09_camiseta_doble_manga_verde_y2k",
    "label": "Camiseta Doble Manga Verde Matcha Y2K",
    "src": "assets/wardrobe/top/09_camiseta_doble_manga_verde_y2k/09_camiseta_doble_manga_verde_y2k_delante.png",
    "thumbnail": "assets/wardrobe/top/09_camiseta_doble_manga_verde_y2k/09_camiseta_doble_manga_verde_y2k_icono.png"
  },
  {
    "id": "10_blusa_cruzada_rosa_lazo_cintura",
    "label": "Blusa Cruzada Rosa Pastel con Lazo en Cintura",
    "src": "assets/wardrobe/top/10_blusa_cruzada_rosa_lazo_cintura/10_blusa_cruzada_rosa_lazo_cintura_delante.png",
    "thumbnail": "assets/wardrobe/top/10_blusa_cruzada_rosa_lazo_cintura/10_blusa_cruzada_rosa_lazo_cintura_icono.png"
  }
],
 bottom:[
  {
    "id": "01_minifalda_gris_pretina_doblada",
    "label": "Minifalda Gris con Pretina Doblada",
    "src": "assets/wardrobe/bottom/01_minifalda_gris_pretina_doblada/01_minifalda_gris_pretina_doblada_delante.png",
    "thumbnail": "assets/wardrobe/bottom/01_minifalda_gris_pretina_doblada/01_minifalda_gris_pretina_doblada_icono.png"
  },
  {
    "id": "02_minifalda_volantes_lazos_negra",
    "label": "Minifalda de Volantes y Lazos Negra",
    "src": "assets/wardrobe/bottom/02_minifalda_volantes_lazos_negra/02_minifalda_volantes_lazos_negra_delante.png",
    "thumbnail": "assets/wardrobe/bottom/02_minifalda_volantes_lazos_negra/02_minifalda_volantes_lazos_negra_icono.png"
  },
  {
    "id": "03_minifalda_volantes_lazos_blanca",
    "label": "Minifalda de Volantes y Lazos Blanca",
    "src": "assets/wardrobe/bottom/03_minifalda_volantes_lazos_blanca/03_minifalda_volantes_lazos_blanca_delante.png",
    "thumbnail": "assets/wardrobe/bottom/03_minifalda_volantes_lazos_blanca/03_minifalda_volantes_lazos_blanca_icono.png"
  },
  {
    "id": "04_minifalda_volantes_denim_lazos_rosa",
    "label": "Minifalda Volantes Denim con Lazos Rosas",
    "src": "assets/wardrobe/bottom/04_minifalda_volantes_denim_lazos_rosa/04_minifalda_volantes_denim_lazos_rosa_delante.png",
    "thumbnail": "assets/wardrobe/bottom/04_minifalda_volantes_denim_lazos_rosa/04_minifalda_volantes_denim_lazos_rosa_icono.png"
  },
  {
    "id": "05_minifalda_punk_denim_encaje_negro",
    "label": "Minifalda Punk Denim Carbón con Encaje Negro",
    "src": "assets/wardrobe/bottom/05_minifalda_punk_denim_encaje_negro/05_minifalda_punk_denim_encaje_negro_delante.png",
    "thumbnail": "assets/wardrobe/bottom/05_minifalda_punk_denim_encaje_negro/05_minifalda_punk_denim_encaje_negro_icono.png"
  },
  {
    "id": "06_minifalda_negra_peluche_leopardo",
    "label": "Minifalda Negra con Cinturón y Peluche Leopardo",
    "src": "assets/wardrobe/bottom/06_minifalda_negra_peluche_leopardo/06_minifalda_negra_peluche_leopardo_delante.png",
    "thumbnail": "assets/wardrobe/bottom/06_minifalda_negra_peluche_leopardo/06_minifalda_negra_peluche_leopardo_icono.png"
  },
  {
    "id": "07_minifalda_denim_encaje_monos_rosa",
    "label": "Minifalda Denim con Encaje y Moños Rosas",
    "src": "assets/wardrobe/bottom/07_minifalda_denim_encaje_monos_rosa/07_minifalda_denim_encaje_monos_rosa_delante.png",
    "thumbnail": "assets/wardrobe/bottom/07_minifalda_denim_encaje_monos_rosa/07_minifalda_denim_encaje_monos_rosa_icono.png"
  },
  {
    "id": "08_jeans_campana_punk_negros_correas",
    "label": "Jeans Campana Punk Negros con Correas",
    "src": "assets/wardrobe/bottom/08_jeans_campana_punk_negros_correas/08_jeans_campana_punk_negros_correas_delante.png",
    "thumbnail": "assets/wardrobe/bottom/08_jeans_campana_punk_negros_correas/08_jeans_campana_punk_negros_correas_icono.png"
  },
  {
    "id": "09_jeans_campana_mariposas_rosas",
    "label": "Jeans Campana Vintage con Mariposas Rosas",
    "src": "assets/wardrobe/bottom/09_jeans_campana_mariposas_rosas/09_jeans_campana_mariposas_rosas_delante.png",
    "thumbnail": "assets/wardrobe/bottom/09_jeans_campana_mariposas_rosas/09_jeans_campana_mariposas_rosas_icono.png"
  },
  {
    "id": "10_jeans_campana_azul_estrellas_blancas",
    "label": "Jeans Campana Azul con Estrellas Blancas",
    "src": "assets/wardrobe/bottom/10_jeans_campana_azul_estrellas_blancas/10_jeans_campana_azul_estrellas_blancas_delante.png",
    "thumbnail": "assets/wardrobe/bottom/10_jeans_campana_azul_estrellas_blancas/10_jeans_campana_azul_estrellas_blancas_icono.png"
  },
  {
    "id": "11_jeans_campana_cadena_peluche_cafe",
    "label": "Jeans Campana con Cadena Dorada y Peluche Café",
    "src": "assets/wardrobe/bottom/11_jeans_campana_cadena_peluche_cafe/11_jeans_campana_cadena_peluche_cafe_delante.png",
    "thumbnail": "assets/wardrobe/bottom/11_jeans_campana_cadena_peluche_cafe/11_jeans_campana_cadena_peluche_cafe_icono.png"
  }
],
 shoes:[
  {
    "id": "01_botas_crema_botones",
    "label": "Botas de ante crema con botones",
    "src": "assets/wardrobe/shoes/01_botas_crema_botones/01_botas_crema_botones_delante.png",
    "thumbnail": "assets/wardrobe/shoes/01_botas_crema_botones/01_botas_crema_botones_icono.png"
  },
  {
    "id": "02_bailarinas_leopardo",
    "label": "Bailarinas de leopardo y ribete rosa",
    "src": "assets/wardrobe/shoes/02_bailarinas_leopardo/02_bailarinas_leopardo_delante.png",
    "thumbnail": "assets/wardrobe/shoes/02_bailarinas_leopardo/02_bailarinas_leopardo_icono.png"
  },
  {
    "id": "03_botas_marrones_hebillas",
    "label": "Botas altas marrones con hebillas",
    "src": "assets/wardrobe/shoes/03_botas_marrones_hebillas/03_botas_marrones_hebillas_delante.png",
    "thumbnail": "assets/wardrobe/shoes/03_botas_marrones_hebillas/03_botas_marrones_hebillas_icono.png"
  },
  {
    "id": "04_botines_negros_moto",
    "label": "Botines negros moto con cremallera",
    "src": "assets/wardrobe/shoes/04_botines_negros_moto/04_botines_negros_moto_delante.png",
    "thumbnail": "assets/wardrobe/shoes/04_botines_negros_moto/04_botines_negros_moto_icono.png"
  },
  {
    "id": "05_merceditas_plataforma_negra",
    "label": "Merceditas negras de plataforma y hebilla dorada",
    "src": "assets/wardrobe/shoes/05_merceditas_plataforma_negra/05_merceditas_plataforma_negra_delante.png",
    "thumbnail": "assets/wardrobe/shoes/05_merceditas_plataforma_negra/05_merceditas_plataforma_negra_icono.png"
  },
  {
    "id": "06_merceditas_plateadas_doble_tira",
    "label": "Merceditas plateadas de doble tira",
    "src": "assets/wardrobe/shoes/06_merceditas_plateadas_doble_tira/06_merceditas_plateadas_doble_tira_delante.png",
    "thumbnail": "assets/wardrobe/shoes/06_merceditas_plateadas_doble_tira/06_merceditas_plateadas_doble_tira_icono.png"
  }
],
 socks:[
  {
    "id": "01_encaje_marfil",
    "label": "Medias de encaje floral marfil",
    "src": "assets/wardrobe/socks/01_encaje_marfil/01_encaje_marfil_delante.png",
    "thumbnail": "assets/wardrobe/socks/01_encaje_marfil/01_encaje_marfil_icono.png"
  },
  {
    "id": "02_calentadores_crema_volantes",
    "label": "Calentadores de punto crema con volantes",
    "src": "assets/wardrobe/socks/02_calentadores_crema_volantes/02_calentadores_crema_volantes_delante.png",
    "thumbnail": "assets/wardrobe/socks/02_calentadores_crema_volantes/02_calentadores_crema_volantes_icono.png"
  },
  {
    "id": "03_encaje_burdeos",
    "label": "Medias de encaje floral burdeos",
    "src": "assets/wardrobe/socks/03_encaje_burdeos/03_encaje_burdeos_delante.png",
    "thumbnail": "assets/wardrobe/socks/03_encaje_burdeos/03_encaje_burdeos_icono.png"
  },
  {
    "id": "04_menta_estrellas_rojas",
    "label": "Medias menta con estrellas rojas",
    "src": "assets/wardrobe/socks/04_menta_estrellas_rojas/04_menta_estrellas_rojas_delante.png",
    "thumbnail": "assets/wardrobe/socks/04_menta_estrellas_rojas/04_menta_estrellas_rojas_icono.png"
  },
  {
    "id": "05_encaje_lavanda",
    "label": "Medias de encaje lavanda",
    "src": "assets/wardrobe/socks/05_encaje_lavanda/05_encaje_lavanda_delante.png",
    "thumbnail": "assets/wardrobe/socks/05_encaje_lavanda/05_encaje_lavanda_icono.png"
  },
  {
    "id": "06_encaje_rosa",
    "label": "Medias de encaje rosa empolvado",
    "src": "assets/wardrobe/socks/06_encaje_rosa/06_encaje_rosa_delante.png",
    "thumbnail": "assets/wardrobe/socks/06_encaje_rosa/06_encaje_rosa_icono.png"
  },
  {
    "id": "07_blancas_muslo_lazos_negros",
    "label": "Medias blancas altas con lazos negros",
    "src": "assets/wardrobe/socks/07_blancas_muslo_lazos_negros/07_blancas_muslo_lazos_negros_delante.png",
    "thumbnail": "assets/wardrobe/socks/07_blancas_muslo_lazos_negros/07_blancas_muslo_lazos_negros_icono.png"
  },
  {
    "id": "08_rodilla_menta_encaje",
    "label": "Medias de encaje menta hasta la rodilla",
    "src": "assets/wardrobe/socks/08_rodilla_menta_encaje/08_rodilla_menta_encaje_delante.png",
    "thumbnail": "assets/wardrobe/socks/08_rodilla_menta_encaje/08_rodilla_menta_encaje_icono.png"
  },
  {
    "id": "09_burdeos_lisas",
    "label": "Medias lisas burdeos",
    "src": "assets/wardrobe/socks/09_burdeos_lisas/09_burdeos_lisas_delante.png",
    "thumbnail": "assets/wardrobe/socks/09_burdeos_lisas/09_burdeos_lisas_icono.png"
  },
  {
    "id": "10_turquesa_espirales",
    "label": "Medias turquesa con espirales negras",
    "src": "assets/wardrobe/socks/10_turquesa_espirales/10_turquesa_espirales_delante.png",
    "thumbnail": "assets/wardrobe/socks/10_turquesa_espirales/10_turquesa_espirales_icono.png"
  }
],
 bag:[
  {
    "id": "01_bolso_lunares_volantes",
    "label": "Bolso de lunares con volantes y lazo",
    "src": "assets/wardrobe/bag/01_bolso_lunares_volantes/01_bolso_lunares_volantes_delante.png",
    "thumbnail": "assets/wardrobe/bag/01_bolso_lunares_volantes/01_bolso_lunares_volantes_icono.png"
  },
  {
    "id": "02_ita_rosa_peluches",
    "label": "Ita bag rosa de peluches",
    "src": "assets/wardrobe/bag/02_ita_rosa_peluches/02_ita_rosa_peluches_delante.png",
    "thumbnail": "assets/wardrobe/bag/02_ita_rosa_peluches/02_ita_rosa_peluches_icono.png"
  },
  {
    "id": "03_bolso_piano_marron",
    "label": "Bolso piano marrón bordado",
    "src": "assets/wardrobe/bag/03_bolso_piano_marron/03_bolso_piano_marron_delante.png",
    "thumbnail": "assets/wardrobe/bag/03_bolso_piano_marron/03_bolso_piano_marron_icono.png"
  },
  {
    "id": "04_bolso_piano_negro",
    "label": "Bolso piano negro con lazo y clave de sol",
    "src": "assets/wardrobe/bag/04_bolso_piano_negro/04_bolso_piano_negro_delante.png",
    "thumbnail": "assets/wardrobe/bag/04_bolso_piano_negro/04_bolso_piano_negro_icono.png"
  },
  {
    "id": "05_ita_blanco_estrellas",
    "label": "Ita bag blanco de estrellas",
    "src": "assets/wardrobe/bag/05_ita_blanco_estrellas/05_ita_blanco_estrellas_delante.png?v=0.16",
    "thumbnail": "assets/wardrobe/bag/05_ita_blanco_estrellas/05_ita_blanco_estrellas_icono.png"
  },
  {
    "id": "06_bolso_rosa_mariposa",
    "label": "Bolso rosa con bordado de mariposa",
    "src": "assets/wardrobe/bag/06_bolso_rosa_mariposa/06_bolso_rosa_mariposa_delante.png?v=0.16",
    "thumbnail": "assets/wardrobe/bag/06_bolso_rosa_mariposa/06_bolso_rosa_mariposa_icono.png"
  },
  {
    "id": "07_tote_manzana_roja",
    "label": "Tote rojo con manzana",
    "src": "assets/wardrobe/bag/07_tote_manzana_roja/07_tote_manzana_roja_delante.png",
    "thumbnail": "assets/wardrobe/bag/07_tote_manzana_roja/07_tote_manzana_roja_icono.png"
  }
]
};