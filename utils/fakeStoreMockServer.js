const http = require('http');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const PORT = Number(process.env.FAKE_STORE_MOCK_PORT ?? 4010);

let parsedEnv = {};
try {
  parsedEnv = dotenv.parse(fs.readFileSync(path.join(__dirname, '..', '.env')));
} catch {
  parsedEnv = {};
}

const VALID_USERNAME = process.env.API_USERNAME || parsedEnv.USERNAME || 'mor_2314';
const VALID_PASSWORD = process.env.API_PASSWORD || parsedEnv.PASSWORD || '83r5^_';

const products = [
  {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 109.95,
    description: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: 'Mens Casual Premium Slim Fit T-Shirts ',
    price: 22.3,
    description: 'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png',
    rating: { rate: 4.1, count: 259 },
  },
  {
    id: 3,
    title: "Mens Cotton Jacket",
    price: 55.99,
    description: 'great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png',
    rating: { rate: 4.7, count: 500 },
  },
  {
    id: 4,
    title: 'Mens Casual Slim Fit',
    price: 15.99,
    description: 'The color could be slightly different between on the screen and in practice.',
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png',
    rating: { rate: 2.1, count: 430 },
  },
  {
    id: 5,
    title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
    price: 695,
    description: 'From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean\'s pearl.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png',
    rating: { rate: 4.6, count: 400 },
  },
  {
    id: 6,
    title: 'Solid Gold Petite Micropave ',
    price: 168,
    description: 'Satisfaction Guaranteed. Return or exchange any order within 30 days.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png',
    rating: { rate: 3.9, count: 70 },
  },
  {
    id: 7,
    title: 'White Gold Plated Princess',
    price: 9.99,
    description: 'Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png',
    rating: { rate: 3, count: 400 },
  },
  {
    id: 8,
    title: 'Pierced Owl Rose Gold Plated Stainless Steel Double',
    price: 10.99,
    description: 'Rose Gold Plated Double Flared Tunnel Plug Earrings.',
    category: 'jewelery',
    image: 'https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png',
    rating: { rate: 1.9, count: 100 },
  },
  {
    id: 9,
    title: 'WD 2TB Elements Portable External Hard Drive - USB 3.0 ',
    price: 64,
    description: 'USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png',
    rating: { rate: 3.3, count: 203 },
  },
  {
    id: 10,
    title: 'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s',
    price: 109,
    description: 'Easy upgrade for faster boot up and shutdown, app load and response. Boosts burst write performance.',
    category: 'electronics',
    image: 'https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png',
    rating: { rate: 2.9, count: 470 },
  },
];

const categories = ['electronics', 'jewelery', "men's clothing", "women's clothing"];

const users = [
  {
    address: {
      geolocation: { lat: '-37.3159', long: '81.1496' },
      city: 'kilcoole',
      street: 'new road',
      number: 7682,
      zipcode: '12926-3874',
    },
    id: 1,
    email: 'john@gmail.com',
    username: 'johnd',
    password: 'm38rmF$',
    name: { firstname: 'john', lastname: 'doe' },
    phone: '1-570-236-7033',
    __v: 0,
  },
  {
    address: {
      geolocation: { lat: '-37.3159', long: '81.1496' },
      city: 'kilcoole',
      street: 'Lovers Ln',
      number: 7267,
      zipcode: '12926-3874',
    },
    id: 2,
    email: 'morrison@gmail.com',
    username: 'mor_2314',
    password: '83r5^_',
    name: { firstname: 'david', lastname: 'morrison' },
    phone: '1-570-236-7033',
    __v: 0,
  },
  {
    address: {
      geolocation: { lat: '40.3467', long: '-30.1310' },
      city: 'Cullman',
      street: 'Frances Ct',
      number: 86,
      zipcode: '29567-1452',
    },
    id: 3,
    email: 'kevin@gmail.com',
    username: 'kevinryan',
    password: 'kev02937@',
    name: { firstname: 'kevin', lastname: 'ryan' },
    phone: '1-567-094-1345',
    __v: 0,
  },
  {
    address: {
      geolocation: { lat: '50.3467', long: '-20.1310' },
      city: 'San Antonio',
      street: 'Hunters Creek Dr',
      number: 6454,
      zipcode: '98234-1734',
    },
    id: 4,
    email: 'donero@gmail.com',
    username: 'donero',
    password: 'ewedon',
    name: { firstname: 'don', lastname: 'romer' },
    phone: '1-765-789-6734',
    __v: 0,
  },
  {
    address: {
      geolocation: { lat: '-30.3467', long: '90.1310' },
      city: 'El paso',
      street: 'prospect st',
      number: 124,
      zipcode: '91101',
    },
    id: 5,
    email: 'derek@gmail.com',
    username: 'derek',
    password: 'jklg*_56',
    name: { firstname: 'derek', lastname: 'powell' },
    phone: '1-678-543-2109',
    __v: 0,
  },
];

const carts = [
  {
    id: 1,
    userId: 1,
    date: '2020-03-02T00:00:00.000Z',
    products: [
      { productId: 1, quantity: 4 },
      { productId: 2, quantity: 1 },
      { productId: 3, quantity: 6 },
    ],
    __v: 0,
  },
  {
    id: 2,
    userId: 1,
    date: '2020-01-02T00:00:00.000Z',
    products: [
      { productId: 2, quantity: 4 },
      { productId: 1, quantity: 10 },
      { productId: 5, quantity: 2 },
    ],
    __v: 0,
  },
  {
    id: 3,
    userId: 2,
    date: '2020-03-01T00:00:00.000Z',
    products: [
      { productId: 1, quantity: 2 },
      { productId: 9, quantity: 1 },
    ],
    __v: 0,
  },
  {
    id: 4,
    userId: 3,
    date: '2020-01-01T00:00:00.000Z',
    products: [{ productId: 1, quantity: 4 }],
    __v: 0,
  },
  {
    id: 5,
    userId: 3,
    date: '2020-03-01T00:00:00.000Z',
    products: [
      { productId: 7, quantity: 1 },
      { productId: 8, quantity: 1 },
    ],
    __v: 0,
  },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
};

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    ...CORS_HEADERS,
  });
  res.end(body === undefined ? '' : JSON.stringify(body));
}

function sendText(res, statusCode, body) {
  res.writeHead(statusCode, {
    'Content-Type': 'text/html; charset=utf-8',
    ...CORS_HEADERS,
  });
  res.end(body);
}

function applyQuery(list, searchParams) {
  let result = [...list];
  const sort = searchParams.get('sort');

  if (sort === 'asc') {
    result.sort((a, b) => a.id - b.id);
  } else if (sort === 'desc') {
    result.sort((a, b) => b.id - a.id);
  }

  const limitParam = searchParams.get('limit');
  if (limitParam !== null) {
    const limit = Number(limitParam);
    if (Number.isFinite(limit) && limit >= 0) {
      result = result.slice(0, limit);
    }
  }

  return result;
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
    const pathname = url.pathname;
    const method = req.method;

    if (method === 'OPTIONS') {
      res.writeHead(204, CORS_HEADERS);
      res.end();
      return;
    }

    if (method === 'GET' && pathname === '/health') {
      sendJson(res, 200, { status: 'ok' });
      return;
    }

    if (method === 'POST' && pathname === '/auth/login') {
      const body = await readJsonBody(req);
      if (body.username === VALID_USERNAME && body.password === VALID_PASSWORD) {
        sendJson(res, 201, { token: 'mock-fakestore-jwt-token' });
        return;
      }
      sendText(res, 401, 'username or password is incorrect');
      return;
    }

    if (method === 'GET' && pathname === '/products') {
      sendJson(res, 200, applyQuery(products, url.searchParams));
      return;
    }

    if (method === 'POST' && pathname === '/products') {
      const body = await readJsonBody(req);
      const id = Math.max(...products.map((product) => product.id)) + 1;
      sendJson(res, 201, { id, ...body });
      return;
    }

    if (method === 'GET' && pathname === '/products/categories') {
      sendJson(res, 200, categories);
      return;
    }

    const categoryMatch = pathname.match(/^\/products\/category\/([^/]+)$/);
    if (method === 'GET' && categoryMatch) {
      const category = decodeURIComponent(categoryMatch[1]);
      sendJson(res, 200, products.filter((product) => product.category === category));
      return;
    }

    const productIdMatch = pathname.match(/^\/products\/(\d+)$/);
    if (productIdMatch) {
      const id = Number(productIdMatch[1]);
      const product = products.find((item) => item.id === id);

      if (method === 'GET') {
        if (!product) {
          sendJson(res, 404, { message: 'Product not found' });
          return;
        }
        sendJson(res, 200, product);
        return;
      }

      if (method === 'PUT') {
        const body = await readJsonBody(req);
        sendJson(res, 200, { id, ...body });
        return;
      }

      if (method === 'DELETE') {
        if (product) {
          sendJson(res, 200, product);
          return;
        }
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          ...CORS_HEADERS,
        });
        res.end();
        return;
      }
    }

    if (method === 'GET' && pathname === '/users') {
      sendJson(res, 200, applyQuery(users, url.searchParams));
      return;
    }

    if (method === 'POST' && pathname === '/users') {
      const id = Math.max(...users.map((user) => user.id)) + 1;
      sendJson(res, 201, { id });
      return;
    }

    const userIdMatch = pathname.match(/^\/users\/(\d+)$/);
    if (userIdMatch) {
      const id = Number(userIdMatch[1]);
      const user = users.find((item) => item.id === id);

      if (method === 'GET') {
        if (!user) {
          sendJson(res, 404, { message: 'User not found' });
          return;
        }
        sendJson(res, 200, user);
        return;
      }

      if (method === 'PUT') {
        const body = await readJsonBody(req);
        sendJson(res, 200, body);
        return;
      }

      if (method === 'DELETE') {
        if (user) {
          sendJson(res, 200, user);
          return;
        }
        sendJson(res, 200, { ...users[0], id });
        return;
      }
    }

    const cartUserMatch = pathname.match(/^\/carts\/user\/(\d+)$/);
    if (method === 'GET' && cartUserMatch) {
      const userId = Number(cartUserMatch[1]);
      sendJson(res, 200, carts.filter((cart) => cart.userId === userId));
      return;
    }

    if (method === 'GET' && pathname === '/carts') {
      let result = [...carts];
      const startDate = url.searchParams.get('startdate');
      const endDate = url.searchParams.get('enddate');

      if (startDate) {
        const rangeStart = new Date(startDate).getTime();
        result = result.filter((cart) => new Date(cart.date).getTime() >= rangeStart);
      }

      if (endDate) {
        const rangeEndDate = new Date(endDate);
        rangeEndDate.setUTCHours(23, 59, 59, 999);
        const rangeEnd = rangeEndDate.getTime();
        result = result.filter((cart) => new Date(cart.date).getTime() <= rangeEnd);
      }

      sendJson(res, 200, applyQuery(result, url.searchParams));
      return;
    }

    if (method === 'POST' && pathname === '/carts') {
      const body = await readJsonBody(req);
      const id = Math.max(...carts.map((cart) => cart.id)) + 1;
      sendJson(res, 201, { id, ...body });
      return;
    }

    const cartIdMatch = pathname.match(/^\/carts\/(\d+)$/);
    if (cartIdMatch) {
      const id = Number(cartIdMatch[1]);
      const cart = carts.find((item) => item.id === id);

      if (method === 'GET') {
        if (!cart) {
          sendJson(res, 404, { message: 'Cart not found' });
          return;
        }
        sendJson(res, 200, cart);
        return;
      }

      if (method === 'PUT') {
        const body = await readJsonBody(req);
        sendJson(res, 200, { id, ...body });
        return;
      }

      if (method === 'DELETE') {
        if (cart) {
          sendJson(res, 200, cart);
          return;
        }
        sendJson(res, 200, null);
        return;
      }
    }

    sendJson(res, 404, { message: 'Not found' });
  } catch (error) {
    sendJson(res, 500, { message: error.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`FakeStore mock API listening on http://127.0.0.1:${PORT}`);
});
