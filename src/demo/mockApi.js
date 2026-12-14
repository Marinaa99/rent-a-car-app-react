// Demo mode: an in-browser mock of the rent-a-car REST API.
// The original Amplitudo Academy API is no longer online, so the app
// serves these sample records instead. Changes are kept in localStorage.
import moment from "moment";

const DB_KEY = "rentacar-demo-db-v1";
export const DEMO_USERS = {
    admin: {email: "admin@demo.com", password: "demo1234"},
    client: {email: "client@demo.com", password: "demo1234"},
};

const d = (days) => moment().add(days, "days").format("YYYY-MM-DD");

const seed = () => {
    const countries = [
        {id: 1, name: "Montenegro"}, {id: 2, name: "Serbia"}, {id: 3, name: "Croatia"},
        {id: 4, name: "Bosnia and Herzegovina"}, {id: 5, name: "Germany"}, {id: 6, name: "Italy"},
    ];
    const cities = [
        {id: 1, name: "Podgorica"}, {id: 2, name: "Budva"}, {id: 3, name: "Kotor"},
        {id: 4, name: "Tivat"}, {id: 5, name: "Bar"}, {id: 6, name: "Herceg Novi"},
    ];
    const users = [
        {id: 1, role_id: 1, first_name: "Admin", last_name: "Demo", email: DEMO_USERS.admin.email, country_id: 1, passport_number: "ME0000001", phone_number: "+38267000001", note: ""},
        {id: 2, role_id: 2, first_name: "Ana", last_name: "Petrović", email: DEMO_USERS.client.email, country_id: 1, passport_number: "ME1234567", phone_number: "+38267111222", note: "Regular customer"},
        {id: 3, role_id: 2, first_name: "Marko", last_name: "Jovanović", email: "marko@example.com", country_id: 2, passport_number: "RS7654321", phone_number: "+38164555666", note: ""},
        {id: 4, role_id: 2, first_name: "Lena", last_name: "Schmidt", email: "lena@example.com", country_id: 5, passport_number: "DE9988776", phone_number: "+4915112345678", note: "Needs child seat"},
        {id: 5, role_id: 2, first_name: "Luca", last_name: "Rossi", email: "luca@example.com", country_id: 6, passport_number: "IT5566778", phone_number: "+393331234567", note: ""},
        {id: 6, role_id: 2, first_name: "Ivana", last_name: "Kovač", email: "ivana@example.com", country_id: 3, passport_number: "HR4433221", phone_number: "+385911234567", note: ""},
    ];
    const vehicles = [
        {id: 1, plate_number: "PG-AB-123", production_year: 2021, type: "Volkswagen Golf 8", number_of_seats: 5, daily_rate: 35, note: "Diesel, manual"},
        {id: 2, plate_number: "PG-CD-456", production_year: 2022, type: "Toyota Yaris Hybrid", number_of_seats: 5, daily_rate: 32, note: "Automatic"},
        {id: 3, plate_number: "BD-EF-789", production_year: 2020, type: "Škoda Octavia", number_of_seats: 5, daily_rate: 40, note: "Large trunk"},
        {id: 4, plate_number: "KO-GH-321", production_year: 2023, type: "Renault Clio", number_of_seats: 5, daily_rate: 28, note: ""},
        {id: 5, plate_number: "TV-IJ-654", production_year: 2022, type: "Volkswagen Transporter", number_of_seats: 9, daily_rate: 75, note: "Van for groups"},
        {id: 6, plate_number: "PG-KL-987", production_year: 2023, type: "BMW X1", number_of_seats: 5, daily_rate: 65, note: "Automatic, 4x4"},
        {id: 7, plate_number: "BR-MN-111", production_year: 2019, type: "Fiat 500", number_of_seats: 4, daily_rate: 25, note: "City car"},
        {id: 8, plate_number: "HN-OP-222", production_year: 2024, type: "Dacia Duster", number_of_seats: 5, daily_rate: 38, note: ""},
    ];
    const res = (id, customer_id, vehicle_id, from, to, pick, drop) => ({id, customer_id, vehicle_id, date_from: d(from), date_to: d(to), pickup_location_id: pick, drop_off_location_id: drop});
    const reservations = [
        res(1, 2, 1, -12, -5, 1, 1), res(2, 3, 3, -3, 4, 2, 3), res(3, 2, 6, 2, 9, 4, 4),
        res(4, 4, 5, 10, 17, 1, 2), res(5, 5, 2, -1, 6, 3, 3), res(6, 6, 4, 15, 20, 5, 6),
        res(7, 2, 7, 25, 30, 2, 2),
    ];
    return {countries, cities, users, vehicles, reservations, nextId: 100};
};

const load = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(DB_KEY));
        if (saved?.users) return saved;
    } catch (e) { /* ignore */ }
    const db = seed();
    save(db);
    return db;
};
const save = (db) => { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } };

const price = (r, v) => {
    const days = Math.max(1, moment(r.date_to).diff(moment(r.date_from), "days"));
    return (days * Number(v?.daily_rate || 0)).toFixed(2);
};
const expand = (db, r) => {
    const vehicle = db.vehicles.find(v => v.id === r.vehicle_id) || {};
    return {
        ...r,
        customer: db.users.find(u => u.id === r.customer_id) || {},
        vehicle,
        pickup_location: db.cities.find(c => c.id === r.pickup_location_id) || {},
        drop_off_location: db.cities.find(c => c.id === r.drop_off_location_id) || {},
        price: r.price ?? price(r, vehicle),
    };
};
const matches = (obj, q, keys) => !q || keys.some(k => String(obj[k] ?? "").toLowerCase().includes(q.toLowerCase()));
const currentUser = (db, config) => {
    const token = String(config.headers?.Authorization || "").replace("Bearer ", "");
    const id = Number(token.replace("demo-token-", ""));
    return db.users.find(u => u.id === id);
};

const respond = (config, status, data) => {
    const response = {data, status, statusText: String(status), headers: {}, config};
    return status < 400
        ? Promise.resolve(response)
        : Promise.reject(Object.assign(new Error(`Request failed with status ${status}`), {response, config}));
};

const STATIC = /(countries|cities|account)$/;
export const mockAdapter = (config) => new Promise(r => setTimeout(r, STATIC.test(config.url || "") ? 0 : 200)).then(() => {
    const db = load();
    const url = new URL(config.url, "http://demo.local/");
    const parts = url.pathname.replace(/^\/+|\/+$/g, "").replace(/^api\//, "").split("/");
    const [resource, rawId] = parts;
    const id = rawId ? Number(rawId) : null;
    const method = (config.method || "get").toLowerCase();
    const body = typeof config.data === "string" ? JSON.parse(config.data || "{}") : (config.data || {});
    const search = url.searchParams.get("search") || "";
    const me = currentUser(db, config);
    const ok = (data) => { save(db); return respond(config, 200, data); };

    if (resource === "login") {
        const user = db.users.find(u => u.email === body.email);
        const known = Object.values(DEMO_USERS).find(u => u.email === body.email);
        if (!user || !known || known.password !== body.password) return respond(config, 401, {message: "Invalid credentials!"});
        return ok({data: {access_token: `demo-token-${user.id}`, email: user.email}});
    }
    if (!me) return respond(config, 401, {message: "Unauthenticated."});

    switch (resource) {
        case "logout": return ok({});
        case "account": return ok(me);
        case "countries": return ok({data: db.countries});
        case "cities": return ok({data: db.cities});
        case "customers":
            return ok({data: db.users.filter(u => u.role_id === 2 && matches(u, search, ["first_name", "last_name", "email", "passport_number"]))});
        case "users": {
            if (method === "post") { const u = {...body, id: db.nextId++, role_id: 2, country_id: Number(body.country_id)}; db.users.push(u); return ok(u); }
            const u = db.users.find(x => x.id === id);
            if (!u) return respond(config, 404, {message: "Not found"});
            if (method === "put") { Object.assign(u, body, {id, country_id: Number(body.country_id ?? u.country_id)}); return ok(u); }
            if (method === "delete") { db.users = db.users.filter(x => x.id !== id); db.reservations = db.reservations.filter(r => r.customer_id !== id); return ok(u); }
            return ok(u);
        }
        case "vehicles": {
            if (!id && method === "get") {
                const list = db.vehicles.filter(v => matches(v, search, ["plate_number", "type", "production_year"]));
                return ok(search ? {data: list} : list);
            }
            if (method === "post") { const v = {...body, id: db.nextId++}; db.vehicles.push(v); return ok(v); }
            const v = db.vehicles.find(x => x.id === id);
            if (!v) return respond(config, 404, {message: "Not found"});
            if (method === "put") { Object.assign(v, body, {id}); return ok({data: v}); }
            if (method === "delete") { db.vehicles = db.vehicles.filter(x => x.id !== id); db.reservations = db.reservations.filter(r => r.vehicle_id !== id); return ok(v); }
            return ok({data: v});
        }
        case "reservations": {
            if (!id && method === "get") {
                const from = url.searchParams.get("date_from"), to = url.searchParams.get("date_to");
                let list = me.role_id === 2 ? db.reservations.filter(r => r.customer_id === me.id) : db.reservations;
                if (from && to) list = list.filter(r => r.date_from <= to && r.date_to >= from);
                return ok({data: list.map(r => expand(db, r))});
            }
            if (method === "post") {
                const r = {id: db.nextId++, customer_id: Number(body.customer_id), vehicle_id: Number(body.vehicle_id),
                    date_from: body.date_from, date_to: body.date_to, price: body.total_price ?? body.price,
                    pickup_location_id: Number(body.pickup_location), drop_off_location_id: Number(body.drop_off_location)};
                db.reservations.push(r); return ok({data: expand(db, r)});
            }
            const r = db.reservations.find(x => x.id === id);
            if (!r) return respond(config, 404, {message: "Not found"});
            if (method === "put") {
                Object.assign(r, {date_from: body.date_from ?? r.date_from, date_to: body.date_to ?? r.date_to, price: body.price ?? r.price,
                    pickup_location_id: Number(body.pickup_location) || r.pickup_location_id,
                    drop_off_location_id: Number(body.drop_off_location) || r.drop_off_location_id});
                return ok({data: expand(db, r)});
            }
            if (method === "delete") { db.reservations = db.reservations.filter(x => x.id !== id); return ok({data: expand(db, r)}); }
            return ok({data: expand(db, r)});
        }
        default: return respond(config, 404, {message: "Not found"});
    }
});
