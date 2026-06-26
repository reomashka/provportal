import {
    pgTable,
    text,
    integer,
    boolean,
    pgEnum,
    jsonb,
    real,
} from "drizzle-orm/pg-core";

export const TransportClass = pgEnum("transport_class", [
    "PASSENGER",
    "CARGO",
    "MOTO",
    "PUBLIC",
    "CONTAINER",
    "EXCLUSIVE",
    "FRACTION",
]);

export type TransportClassEnum = (typeof TransportClass.enumValues)[number];

// Автосалоны
export const Showroom = pgEnum("showroom", [
    "AVTOMAKS",
    "MERCURY_AUTO",
    "ROFL",
    "WORLD_OF_AUTO",
    "OGONEK",
    "MIRBUS",
]);

// Топливо
export const FuelType = pgEnum("fuel_type", [
    "AI92",
    "AI95",
    "AI98",
    "AI100",
    "DT",
    "ELECTRIC",
]);

// Страна производства
export const CountryOrigin = pgEnum("country_origin", [
    "USSR_RUSSIA",
    "USA",
    "GERMANY",
    "FRANCE",
    "ITALY",
    "SWEDEN",
    "UK",
    "JAPAN",
    "CZECH_REPUBLIC",
    "UKRAINE",
    "BELARUS",
    "AUSTRIA",
    "SOUTH_KOREA",
    "USSR_HUNGARY",
    "USSR_UKRAINE",
    "CHINA",
]);

// Города
export const ShowroomCity = pgEnum("showroom_city", [
    "PRIVOLZHSK",
    "NEVSKY",
    "MIRNY",
]);

// Тип транспорта
export const TransportType = pgEnum("transport_type", [
    "HATCHBACK",
    "SEDAN",
    "COUPE",
    "LIFTBACK",
    "UNIVERSAL",
    "CROSSOVER",
    "VAN",
    "VNEDOROZNIK",
    "MINIBUS",
    "BUS",
    "TYAGACH",
    "TRUCK",
    "PICKUP",
    "CABRIOLET",
    "MOTOCYCLE",
    "MINIVAN",
]);

// Тип привода
export const DriveType = pgEnum("drive_type", ["FRONT", "REAR", "ALL"]);

export type TransportCustomization = {
    paint: {
        interior: boolean;
        primary: boolean;
        secondary: boolean;
        tertiary: boolean;
        antichrome: boolean;
    };
    accessories: { name: string; price: number }[];
    rims: string | null;
};

export const transport = pgTable("transport", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: text("name").notNull(),
    uniqueName: text("unique_name").notNull(),
    price: integer("price"),
    topSpeed: integer("top_speed"),
    time0To100: real("time_0_100"),
    timeToTopSpeed: real("time_to_top_speed"),
    volumeTank: integer("volume_tank"),
    fuelType: FuelType("fuel_type"),
    slots: integer("slots"),
    seats: integer("seats"),
    liteInsurance: integer("lite_insurance"),
    repairWithoutInsurance: integer("repair_without_ins"),
    hasStandIns: boolean("has_stand_ins").default(false),
    hasExcIns: boolean("has_exc_ins").default(false),
    typeBody: TransportType("type_body"),
    showroom: Showroom("showroom"),
    driveType: DriveType("drive_type"),
    epp: boolean("epp"),
    city: ShowroomCity("showroom_city"),
    country: CountryOrigin("country_origin"),
    stageCounter: integer("stage_counter"),
    gosCostOld: integer("gos_cost_old").array().default([]),
    transportClass: TransportClass("class"),
    units: integer("units"),
    customization: jsonb("customization").$type<TransportCustomization>(),
});
