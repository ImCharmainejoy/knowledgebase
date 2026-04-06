import {
    abra_cities, agusan_del_norte_cities, agusan_del_sur_cities,
    aklan_cities, albay_cities, antique_cities,apayao_cities,
    aurora_cities, basilan_cities, bataan_cities, batanes_cities,
    batangas_cities, benguet_cities, biliran_cities, bohol_cities,
    bukidnon_cities, bulacan_cities, cagayan_cities,
    camarines_norte_cities, camarines_sur_cities, camiguin_cities,
    capiz_cities, catanduanes_cities, cavite_cities, cebu_cities,
    cotabato_cities
} from './useAbccities'
import {
    davao_de_oro_cities, davao_del_norte_cities, davao_del_sur_cities,
    davao_occidental_cities, davao_oriental_cities, dinagat_islands_cities,
    eastern_samar_cities, guimaras_cities, ifugao_cities, ilocos_norte_cities,
    ilocos_sur_cities, iloilo_cities, isabela_cities, kalinga_cities,
    la_union_cities, laguna_cities, lanao_del_norte_cities,
    lanao_del_sur_cities, leyte_cities
} from './useDtolcities'
import {
    maguindanao_cities, marinduque_cities, masbate_cities,
    misamis_ccidental_cities, misamis_oriental,
    mountain_province_cities, ncr_manila_cities,
    ncr_fourth_cities, ncr_second_cities,
    ncr_third_cities, negros_occidental_cities,
    negros_oriental_cities, northern_samar_cities,
    nueva_ecija_cities, nueva_vizcaya_cities,
    occidental_mindoro_cities, oriental_mindoro_cities,
    palawan_cities, pampanga_cities, pangasinan_cities
} from './useMtopcities'
import {
    quezon_cities, quirino_cities, rizal_cities, romblon_cities, samar_cities,
    sarangani_cities, siquijor_cities, sorsogon_cities, south_cotabato_cities,
    southern_leyte_cities, sultan_kudarat_cities, sulo_cities,
    surigao_del_norte_cities, surigao_del_sur_cities, tarlac_cities, tawi_tawi_cities,
    zambales_cities, zamboanga_del_norte_cities, zamboanga_del_sur_cities,
    zamboanga_sibugay_cities    
} from './useQtozcities'

interface City {
    city: string,
    barangays: string[]
}
interface ProvinceData {
    province: string,
    cities: City[]
}

export const provinces: ProvinceData[] = [
        {
            province: 'ABRA',
            cities: abra_cities
        },
        {
            province: 'AGUSAN DEL NORTE',
            cities: agusan_del_norte_cities
        },
        {
            province: 'AGUSAN DEL SUR',
            cities: agusan_del_sur_cities
        },
        {
            province: 'AKLAN',
            cities: aklan_cities
        },
        {
            province: 'ALBAY',
            cities: albay_cities
        },
        {
            province: 'ANTIQUE',
            cities: antique_cities
        },
        {
            province: 'APAYAO',
            cities: apayao_cities
        },
        {
            province: 'AURORA',
            cities: aurora_cities
        },
        {
            province: 'BASILAN',
            cities: basilan_cities
        },
        {
            province: 'BATAAN',
            cities: bataan_cities
        },
        {
            province: 'BATANES',
            cities: batanes_cities
        },
        {
            province: 'BATANGAS',
            cities: batangas_cities
        },
        {
            province: 'BENGUET',
            cities: benguet_cities
        },
        {
            province: 'BILIRAN',
            cities: biliran_cities
        },
        {
            province: 'BOHOL',
            cities: bohol_cities
        },
        {
            province: 'BUKIDNON',
            cities: bukidnon_cities
        },
        {
            province: 'BULACAN',
            cities: bulacan_cities
        },
        {
            province: 'CAGAYAN',
            cities: cagayan_cities
        },
        {
            province: 'CAMARINES NORTE',
            cities: camarines_norte_cities
        },
        {
            province: 'CAMARINES SUR',
            cities: camarines_sur_cities
        },
        {
            province: 'CAMIGUIN',
            cities: camiguin_cities
        },
        {
            province: 'CAPIZ',
            cities: capiz_cities
        },
        {
            province: 'CATANDUANES',
            cities: catanduanes_cities
        },
        {
            province: 'CAVITE',
            cities: cavite_cities
        },
        {
            province: 'CEBU',
            cities: cebu_cities
        },
        {
            province: 'COTABATO (NORTH COTABATO)',
            cities: cotabato_cities
        },
        {
            province: 'DAVAO DE ORO (COMPOSTELA VALLEY)',
            cities: davao_de_oro_cities
        },
        {
            province: 'DAVAO DEL NORTE',
            cities: davao_del_norte_cities
        },
        {
            province: 'DAVAO DEL SUR',
            cities: davao_del_sur_cities
        },
        {
            province: 'DAVAO OCCIDENTAL',
            cities: davao_occidental_cities
        },
        {
            province: 'DAVAO ORIENTAL',
            cities: davao_oriental_cities
        },
        {
            province: 'DINAGAT ISLANDS',
            cities: dinagat_islands_cities
        },
        {
            province: 'EASTERN SAMAR',
            cities: eastern_samar_cities
        },
        {
            province: 'GUIMARAS',
            cities: guimaras_cities
        },
        {
            province: 'IFUGAO',
            cities: ifugao_cities
        },
        {
            province: 'ILOCOS NORTE',
            cities: ilocos_norte_cities
        },
        {
            province: 'ILOCOS SUR',
            cities: ilocos_sur_cities
        },
        {
            province: 'ILOILO',
            cities: iloilo_cities
        },
        {
            province: 'ISABELA',
            cities: isabela_cities
        },
        {
            province: 'KALINGA',
            cities: kalinga_cities
        },
        {
            province: 'LA UNION',
            cities: la_union_cities
        },
        {
            province: 'LAGUNA',
            cities: laguna_cities
        },
        {
            province: 'LANAO DEL NORTE',
            cities: lanao_del_norte_cities
        },
        {
            province: 'LANAO DEL SUR',
            cities: lanao_del_sur_cities
        },
        {
            province: 'LEYTE',
            cities: leyte_cities
        },
        {
            province: 'MAGUINDANAO',
            cities: maguindanao_cities
        },
        {
            province: 'MARINDUQUE',
            cities: marinduque_cities
        },
        {
            province: 'MASBATE',
            cities: masbate_cities
        },
        {
            province: 'MISAMIS OCCIDENTAL',
            cities: misamis_ccidental_cities
        },
        {
            province: 'MISAMIS ORIENTAL',
            cities: misamis_oriental
        },
        {
            province: 'MOUNTAIN PROVINCE',
            cities: mountain_province_cities
        },
        {
            province: 'NCR, CITY OF MANILA, FIRST DISTRICT (Not a Province)',
            cities: ncr_manila_cities
        },
        {
            province: 'NCR, FOURTH DISTRICT (Not a Province)',
            cities: ncr_fourth_cities
        },
        {
            province: 'NCR, SECOND DISTRICT (Not a Province)',
            cities: ncr_second_cities
        },
        {
            province: 'NCR, THIRD DISTRICT (Not a Province)',
            cities: ncr_third_cities
        },
        {
            province: 'NEGROS OCCIDENTAL',
            cities: negros_occidental_cities
        },
        {
            province: 'NEGROS ORIENTAL',
            cities: negros_oriental_cities
        },
        {
            province: 'NORTHERN SAMAR',
            cities: northern_samar_cities
        },
        {
            province: 'NUEVA ECIJA',
            cities: nueva_ecija_cities
        },
        {
            province: 'NUEVA VIZCAYA',
            cities: nueva_vizcaya_cities
        },
        {
            province: 'OCCIDENTAL MINDORO',
            cities: occidental_mindoro_cities
        },
        {
            province: 'ORIENTAL MINDORO',
            cities: oriental_mindoro_cities
        },
        {
            province: 'PALAWAN',
            cities: palawan_cities
        },
        {
            province: 'PAMPANGA',
            cities: pampanga_cities
        },
        {
            province: 'PANGASINAN',
            cities: pangasinan_cities
        },
        {
            province: 'QUEZON',
            cities: quezon_cities
        },
        {
            province: 'QUIRINO',
            cities: quirino_cities
        },
        {
            province: 'RIZAL',
            cities: rizal_cities
        },
        {
            province: 'ROMBLON',
            cities: romblon_cities
        },
        {
            province: 'SAMAR (WESTERN SAMAR)',
            cities: samar_cities
        },
        {
            province: 'SARANGANI',
            cities: sarangani_cities
        },
        {
            province: 'SIQUIJOR',
            cities: siquijor_cities
        },
        {
            province: 'SORSOGON',
            cities: sorsogon_cities
        },
        {
            province: 'SOUTH COTABATO',
            cities: south_cotabato_cities
        },
        {
            province: 'SOUTHERN LEYTE',
            cities: southern_leyte_cities
        },
        {
            province: 'SULTAN KUDARAT',
            cities: sultan_kudarat_cities
        },
        {
            province: 'SULU',
            cities: sulo_cities
        },
        {
            province: 'SURIGAO DEL NORTE',
            cities: surigao_del_norte_cities
        },
        {
            province: 'SURIGAO DEL SUR',
            cities: surigao_del_sur_cities
        },
        {
            province: 'TARLAC',
            cities: tarlac_cities
        },
        {
            province: 'TAWI-TAWI',
            cities: tawi_tawi_cities
        },
        {
            province: 'ZAMBALES',
            cities: zambales_cities
        },
        {
            province: 'ZAMBOANGA DEL NORTE',
            cities: zamboanga_del_norte_cities
        },
        {
            province: 'ZAMBOANGA DEL SUR',
            cities: zamboanga_del_sur_cities
        },
        {
            province: 'ZAMBOANGA SIBUGAY',
            cities: zamboanga_sibugay_cities
        }
    ]
