export async function getOrder(id) {
  return (await getOrders()).find((order) => order.id.toString() === id)
}

export async function getRecentOrders() {
  return (await getOrders()).slice(0, 10)
}

export async function getOrders() {
  return [
    {
      id: 3000,
      url: '/orders/3000',
      date: 'May 9, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_2HLf8DfYJ0Db7asfCC5T546TY',
        card: {
          number: '1254',
          type: 'American Express',
          expiry: '01 / 2025',
        },
      },
      customer: {
        name: 'Leslie Alexander',
        email: 'leslie.alexander@example.com',
        address: '123 Main St. Toronto, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3001,
      url: '/orders/3001',
      date: 'May 5, 2024',
      amount: {
        usd: '$299.00',
        cad: '$409.13',
        fee: '$12.27',
        net: '$396.86',
      },
      payment: {
        transactionId: 'ch_1KLf7AsYJ0Dda7fs3CC5d46TY',
        card: {
          number: '3897',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Michael Foster',
        email: 'michael.foster@example.com',
        address: '357 Bridge St. New York, NY',
        country: 'USA',
        countryFlagUrl: '/flags/us.svg',
      },
      event: await getEvent('1001'),
    },
    {
      id: 3002,
      url: '/orders/3002',
      date: 'Apr 28, 2024',
      amount: {
        usd: '$150.00',
        cad: '$205.25',
        fee: '$6.15',
        net: '$199.10',
      },
      payment: {
        transactionId: 'ch_2DLf5AsYJ0Ddb7fs3CC5d46TY',
        card: {
          number: '7421',
          type: 'Mastercard',
          expiry: '12 / 2026',
        },
      },
      customer: {
        name: 'Dries Vincent',
        email: 'dries.vincent@example.com',
        address: '456 Elm St. Vancouver, BC',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1002'),
    },
    {
      id: 3003,
      url: '/orders/3003',
      date: 'Apr 23, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_3KLf6DfYJ0Db7fassCC546TY',
        card: {
          number: '5683',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Lindsay Walton',
        email: 'lindsay.walton@example.com',
        address: '789 Oak St. Montreal, QC',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3004,
      url: '/orders/3004',
      date: 'Apr 18, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_4HLf7DfYJ0Db78fas3C5d6TY',
        card: {
          number: '9576',
          type: 'Visa',
          expiry: '01 / 2025',
        },
      },
      customer: {
        name: 'Courtney Henry',
        email: 'courtney.henry@example.com',
        address: '321 Pine St. Calgary, AB',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3005,
      url: '/orders/3005',
      date: 'Apr 14, 2024',
      amount: {
        usd: '$299.00',
        cad: '$409.13',
        fee: '$12.27',
        net: '$396.86',
      },
      payment: {
        transactionId: 'ch_5HLf8DfYJ0Ddb78fas3CC5TY',
        card: {
          number: '2310',
          type: 'Visa',
          expiry: '08 / 2024',
        },
      },
      customer: {
        name: 'Tom Cook',
        email: 'tom.cook@example.com',
        address: '741 Lake St. Miami, FL',
        country: 'USA',
        countryFlagUrl: '/flags/us.svg',
      },
      event: await getEvent('1001'),
    },
    {
      id: 3006,
      url: '/orders/3006',
      date: 'Apr 10, 2024',
      amount: {
        usd: '$150.00',
        cad: '$205.25',
        fee: '$6.15',
        net: '$199.10',
      },
      payment: {
        transactionId: 'ch_6KLf9DfYJ0Db7asf3CC54dTY',
        card: {
          number: '6942',
          type: 'Mastercard',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Whitney Francis',
        email: 'whitney.francis@example.com',
        address: '654 Maple St. Ottawa, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1002'),
    },
    {
      id: 3007,
      url: '/orders/3007',
      date: 'Apr 6, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_7KLf6DfYJ0Ddb78fs3C5d6TY',
        card: {
          number: '8473',
          type: 'Visa',
          expiry: '08 / 2024',
        },
      },
      customer: {
        name: 'Leonard Krasner',
        email: 'leonard.krasner@example.com',
        address: '987 Birch St. Winnipeg, MB',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3008,
      url: '/orders/3008',
      date: 'Apr 3, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_8HLf5AsYJ0Db78fassCC5d6TY',
        card: {
          number: '5061',
          type: 'Visa',
          expiry: '11 / 2026',
        },
      },
      customer: {
        name: 'Floyd Miles',
        email: 'floyd.miles@example.com',
        address: '147 Cedar St. Quebec City, QC',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3009,
      url: '/orders/3009',
      date: 'Mar 29, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_9KLf7DfYJ0Ddb78fas3C5dTY',
        card: {
          number: '3129',
          type: 'American Express',
          expiry: '06 / 2025',
        },
      },
      customer: {
        name: 'Emily Selman',
        email: 'emily.selman@example.com',
        address: '258 Willow St. Halifax, NS',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3010,
      url: '/orders/3010',
      date: 'Mar 25, 2024',
      amount: {
        usd: '$299.00',
        cad: '$409.13',
        fee: '$12.27',
        net: '$396.86',
      },
      payment: {
        transactionId: 'ch_1KLf8DfYJ0Db78fas3CC54TY',
        card: {
          number: '6498',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Kristin Watson',
        email: 'kristin.watson@example.com',
        address: '369 Spruce St. Edmonton, AB',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1001'),
    },
    {
      id: 3011,
      url: '/orders/3011',
      date: 'Mar 21, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_2KLf9DfYJ0Db78fas3CC546Y',
        card: {
          number: '1732',
          type: 'American Express',
          expiry: '08 / 2024',
        },
      },
      customer: {
        name: 'Emma Dorsey',
        email: 'emma.dorsey@example.com',
        address: '159 Park St. Chicago, IL',
        country: 'USA',
        countryFlagUrl: '/flags/us.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3012,
      url: '/orders/3012',
      date: 'Mar 16, 2024',
      amount: {
        usd: '$150.00',
        cad: '$205.25',
        fee: '$6.15',
        net: '$199.10',
      },
      payment: {
        transactionId: 'ch_3HLf6DfYJ0Db7afs3CC54dTY',
        card: {
          number: '8256',
          type: 'Visa',
          expiry: '01 / 2024',
        },
      },
      customer: {
        name: 'Alicia Bell',
        email: 'alicia.bell@example.com',
        address: '741 Laurel St. Regina, SK',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1002'),
    },
    {
      id: 3013,
      url: '/orders/3013',
      date: 'Mar 12, 2024',
      amount: {
        usd: '$299.00',
        cad: '$409.13',
        fee: '$12.27',
        net: '$396.86',
      },
      payment: {
        transactionId: 'ch_4DLf7DfYJ0Db78fs3CC5d46Y',
        card: {
          number: '4901',
          type: 'Mastercard',
          expiry: '06 / 2025',
        },
      },
      customer: {
        name: 'Jenny Wilson',
        email: 'jenny.wilson@example.com',
        address: '852 Ash St. Saskatoon, SK',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1001'),
    },
    {
      id: 3014,
      url: '/orders/3014',
      date: 'Mar 8, 2024',
      amount: {
        usd: '$150.00',
        cad: '$205.25',
        fee: '$6.15',
        net: '$199.10',
      },
      payment: {
        transactionId: 'ch_5KLf8DfYJ0Db78fssCC54TY',
        card: {
          number: '7365',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Anna Roberts',
        email: 'anna.roberts@example.com',
        address: '852 Hill St. Houston, TX',
        country: 'USA',
        countryFlagUrl: '/flags/us.svg',
      },
      event: await getEvent('1002'),
    },
    {
      id: 3015,
      url: '/orders/3015',
      date: 'Mar 4, 2024',
      amount: {
        usd: '$150.00',
        cad: '$205.25',
        fee: '$6.15',
        net: '$199.10',
      },
      payment: {
        transactionId: 'ch_6HLf9DfYJ0Db78fas3CC546TY',
        card: {
          number: '2849',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Benjamin Russel',
        email: 'benjamin.russel@example.com',
        address: '963 Cherry St. Victoria, BC',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1002'),
    },
    {
      id: 3016,
      url: '/orders/3016',
      date: 'Feb 28, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_7HLf6DfYJ0Db78fas3CC546Y',
        card: {
          number: '6132',
          type: 'Mastercard',
          expiry: '01 / 2026',
        },
      },
      customer: {
        name: 'Jeffrey Webb',
        email: 'jeffrey.webb@example.com',
        address: '654 Ocean St. Hamilton, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3017,
      url: '/orders/3017',
      date: 'Feb 23, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_8KLf5DfYJ0Db78fas3CC546TY',
        card: {
          number: '9054',
          type: 'Mastercard',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Kathryn Murphy',
        email: 'kathryn.murphy@example.com',
        address: '357 River St. London, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3018,
      url: '/orders/3018',
      date: 'Feb 19, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_9HLf8DfYJ0Db78fas3CC5dTY',
        card: {
          number: '4287',
          type: 'Mastercard',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Lawrence Hunter',
        email: 'lawrence.hunter@example.com',
        address: '159 Lake St. Mississauga, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3019,
      url: '/orders/3019',
      date: 'Feb 15, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_1HLf9DfYJ0Db78fas3CC54TY',
        card: {
          number: '1765',
          type: 'Visa',
          expiry: '06 / 2025',
        },
      },
      customer: {
        name: 'Yvette Armstrong',
        email: 'yvette.armstrong@example.com',
        address: '852 Forest St. Markham, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3020,
      url: '/orders/3020',
      date: 'Feb 10, 2024',
      amount: {
        usd: '$299.00',
        cad: '$409.13',
        fee: '$12.27',
        net: '$396.86',
      },
      payment: {
        transactionId: 'ch_2DLf6DfYJ0Db78fas3CC546TY',
        card: {
          number: '5923',
          type: 'Visa',
          expiry: '12 / 2024',
        },
      },
      customer: {
        name: 'Angela Fisher',
        email: 'angela.fisher@example.com',
        address: '741 Hill St. Brampton, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1001'),
    },
    {
      id: 3021,
      url: '/orders/3021',
      date: 'Feb 5, 2024',
      amount: {
        usd: '$80.00',
        cad: '$109.47',
        fee: '$3.28',
        net: '$106.19',
      },
      payment: {
        transactionId: 'ch_3KLf5DfYJ0Db78fassCC546TY',
        card: {
          number: '3014',
          type: 'Visa',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Blake Reid',
        email: 'blake.reid@example.com',
        address: '369 Valley St. Oshawa, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1000'),
    },
    {
      id: 3022,
      url: '/orders/3022',
      date: 'Feb 1, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_4HLf8DfYJ0Db78fas3CC546Y',
        card: {
          number: '8642',
          type: 'American Express',
          expiry: '11 / 2026',
        },
      },
      customer: {
        name: 'Hector Gibbons',
        email: 'hector.gibbons@example.com',
        address: '258 Ridge St. Richmond Hill, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3023,
      url: '/orders/3023',
      date: 'Jan 27, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_5KLf9DfYJ0Db78fs3CC546TY',
        card: {
          number: '5173',
          type: 'Visa',
          expiry: '12 / 2025',
        },
      },
      customer: {
        name: 'Fabricio Mendes',
        email: 'fabricio.mendes@example.com',
        address: '147 Park St. Vaughan, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3024,
      url: '/orders/3024',
      date: 'Jan 22, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_6HLf6DfYJ0Db78fas3CC5dTY',
        card: {
          number: '6298',
          type: 'Mastercard',
          expiry: '06 / 2024',
        },
      },
      customer: {
        name: 'Jillian Steward',
        email: 'jillian.steward@example.com',
        address: '987 Grove St. Windsor, ON',
        country: 'Canada',
        countryFlagUrl: '/flags/ca.svg',
      },
      event: await getEvent('1003'),
    },
    {
      id: 3025,
      url: '/orders/3025',
      date: 'Jan 18, 2024',
      amount: {
        usd: '$114.99',
        cad: '$157.34',
        fee: '$4.72',
        net: '$152.62',
      },
      payment: {
        transactionId: 'ch_7HLf7DfYJ0Db78fas3CC546TY',
        card: {
          number: '9401',
          type: 'American Express',
          expiry: '08 / 2025',
        },
      },
      customer: {
        name: 'Chelsea Hagon',
        email: 'chelsea.hagon@example.com',
        address: '654 Court St. Los Angeles, CA',
        country: 'USA',
        countryFlagUrl: '/flags/us.svg',
      },
      event: await getEvent('1003'),
    },
  ]
}

export async function getEvent(id) {
  return (await getEvents()).find((event) => event.id.toString() === id)
}

export async function getEventOrders(id) {
  return (await getOrders()).filter((order) => order.event.id.toString() === id)
}

export async function getEvents() {
  return [
    {
      id: 1000,
      name: 'Bear Hug: Live in Concert',
      url: '/events/1000',
      date: 'May 20, 2024',
      time: '10 PM',
      location: 'Harmony Theater, Winnipeg, MB',
      totalRevenue: '$102,552',
      totalRevenueChange: '+3.2%',
      ticketsAvailable: 500,
      ticketsSold: 350,
      ticketsSoldChange: '+8.1%',
      pageViews: '24,300',
      pageViewsChange: '-0.75%',
      status: 'On Sale',
      imgUrl: '/events/bear-hug.jpg',
      thumbUrl: '/events/bear-hug-thumb.jpg',
    },
    {
      id: 1001,
      name: 'Six Fingers — DJ Set',
      url: '/events/1001',
      date: 'Jun 2, 2024',
      time: '8 PM',
      location: 'Moonbeam Arena, Uxbridge, ON',
      totalRevenue: '$24,115',
      totalRevenueChange: '+3.2%',
      ticketsAvailable: 150,
      ticketsSold: 72,
      ticketsSoldChange: '+8.1%',
      pageViews: '57,544',
      pageViewsChange: '-2.5%',
      status: 'On Sale',
      imgUrl: '/events/six-fingers.jpg',
      thumbUrl: '/events/six-fingers-thumb.jpg',
    },
    {
      id: 1002,
      name: 'We All Look The Same',
      url: '/events/1002',
      date: 'Aug 5, 2024',
      time: '4 PM',
      location: 'Electric Coliseum, New York, NY',
      totalRevenue: '$40,598',
      totalRevenueChange: '+3.2%',
      ticketsAvailable: 275,
      ticketsSold: 275,
      ticketsSoldChange: '+8.1%',
      pageViews: '122,122',
      pageViewsChange: '-8.0%',
      status: 'Closed',
      imgUrl: '/events/we-all-look-the-same.jpg',
      thumbUrl: '/events/we-all-look-the-same-thumb.jpg',
    },
    {
      id: 1003,
      name: 'Viking People',
      url: '/events/1003',
      date: 'Dec 31, 2024',
      time: '8 PM',
      location: 'Tapestry Hall, Cambridge, ON',
      totalRevenue: '$3,552',
      totalRevenueChange: '+3.2%',
      ticketsAvailable: 40,
      ticketsSold: 6,
      ticketsSoldChange: '+8.1%',
      pageViews: '9,000',
      pageViewsChange: '-0.15%',
      status: 'On Sale',
      imgUrl: '/events/viking-people.jpg',
      thumbUrl: '/events/viking-people-thumb.jpg',
    },
  ]
}

export function getCountries() {
  return [
    {
      name: 'Canada',
      code: 'CA',
      flagUrl: '/flags/ca.svg',
      regions: [
        'Alberta',
        'British Columbia',
        'Manitoba',
        'New Brunswick',
        'Newfoundland and Labrador',
        'Northwest Territories',
        'Nova Scotia',
        'Nunavut',
        'Ontario',
        'Prince Edward Island',
        'Quebec',
        'Saskatchewan',
        'Yukon',
      ],
    },
    {
      name: 'Mexico',
      code: 'MX',
      flagUrl: '/flags/mx.svg',
      regions: [
        'Aguascalientes',
        'Baja California',
        'Baja California Sur',
        'Campeche',
        'Chiapas',
        'Chihuahua',
        'Ciudad de Mexico',
        'Coahuila',
        'Colima',
        'Durango',
        'Guanajuato',
        'Guerrero',
        'Hidalgo',
        'Jalisco',
        'Mexico State',
        'Michoacán',
        'Morelos',
        'Nayarit',
        'Nuevo León',
        'Oaxaca',
        'Puebla',
        'Querétaro',
        'Quintana Roo',
        'San Luis Potosí',
        'Sinaloa',
        'Sonora',
        'Tabasco',
        'Tamaulipas',
        'Tlaxcala',
        'Veracruz',
        'Yucatán',
        'Zacatecas',
      ],
    },
    {
      name: 'United States',
      code: 'US',
      flagUrl: '/flags/us.svg',
      regions: [
        'Alabama',
        'Alaska',
        'American Samoa',
        'Arizona',
        'Arkansas',
        'California',
        'Colorado',
        'Connecticut',
        'Delaware',
        'Washington DC',
        'Micronesia',
        'Florida',
        'Georgia',
        'Guam',
        'Hawaii',
        'Idaho',
        'Illinois',
        'Indiana',
        'Iowa',
        'Kansas',
        'Kentucky',
        'Louisiana',
        'Maine',
        'Marshall Islands',
        'Maryland',
        'Massachusetts',
        'Michigan',
        'Minnesota',
        'Mississippi',
        'Missouri',
        'Montana',
        'Nebraska',
        'Nevada',
        'New Hampshire',
        'New Jersey',
        'New Mexico',
        'New York',
        'North Carolina',
        'North Dakota',
        'Northern Mariana Islands',
        'Ohio',
        'Oklahoma',
        'Oregon',
        'Palau',
        'Pennsylvania',
        'Puerto Rico',
        'Rhode Island',
        'South Carolina',
        'South Dakota',
        'Tennessee',
        'Texas',
        'Utah',
        'Vermont',
        'U.S. Virgin Islands',
        'Virginia',
        'Washington',
        'West Virginia',
        'Wisconsin',
        'Wyoming',
        'Armed Forces Americas',
        'Armed Forces Europe',
        'Armed Forces Pacific',
      ],
    },
  ]
}

export function getFleets(){
  return [
    {
        "_id": "66ba2c3f34ec68dde0c50805",
        "capacity": 2,
        "realOdometer": 222222,
        "lastOdometer": 222222,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "104",
        "vin": "4HGBH41JXMN40914",
        "driverCarColor": "White",
        "driverCarModel": "Toyota Highlander",
        "driverCarYear": "2020",
        "driverCarNumber": "6ZDCW324",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/66ba2c3f34ec68dde0c50805.png",
        "vehicleTrackingNumber": "FQYKBF",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Ambulatory",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png"
        },
        "los": "66ba20410dbc459841acbefd",
        "spaceTypeDetails": {
            "title": "Ambulatory"
        },
        "spaceType": "66ba20910dbc459841acbfd7",
        "serviceAreas": [
            "66ba27730dbc459841acc813",
            "67b499518e063a8ba5b24c39"
        ],
        "bodyType": "fullcut",
        "fuelType": "petrol",
        "gasCardNumber": "",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad",
            "67efc9daffed8a72a9deb8cd",
            "68370a609dec398d11679ef5"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "683da408335362928f5e3d4f"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "683da408335362928f5e3d50"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "683da408335362928f5e3d51"
            },
            {
                "isDefault": true,
                "capacity": 2,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "683da408335362928f5e3d52"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-08-12T15:37:35.295Z",
        "updatedAt": "2025-06-02T13:15:52.627Z",
        "__v": 4,
        "driver": {
            "_id": "66c8aacd3ca9406b09a44982",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731596294573-DESIGN~4.JPG",
            "displayName": "Celeste Areolla"
        }
    },
    {
        "_id": "66c31dd18f24cb56cae26aa8",
        "capacity": 5,
        "realOdometer": 90078,
        "lastOdometer": 90078,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "105",
        "vin": "5HGBH41JXMN50915",
        "driverCarColor": "white",
        "driverCarModel": "Mercedes Sprinter",
        "driverCarYear": "2024",
        "driverCarNumber": "5XBYT390",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/66c31dd18f24cb56cae26aa8.png",
        "vehicleTrackingNumber": "CWHWUP",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Stretcher",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473999983-387627.png"
        },
        "los": "66ba20530dbc459841acbf26",
        "spaceTypeDetails": {
            "title": "Stretcher"
        },
        "spaceType": "66ba20af0dbc459841acbff2",
        "serviceAreas": [
            "67b499518e063a8ba5b24c39",
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "minicut",
        "fuelType": "petrol",
        "gasCardNumber": "343443",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "682ccee2213bd3a08ae8b4be"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "682ccee2213bd3a08ae8b4bf"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "682ccee2213bd3a08ae8b4c0"
            },
            {
                "isDefault": true,
                "capacity": 5,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "682ccee2213bd3a08ae8b4c1"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-08-19T10:26:25.295Z",
        "updatedAt": "2025-05-20T18:50:10.798Z",
        "__v": 7,
        "driver": {
            "_id": "66c847bc531bc79aa852ddf2",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731599807746-Create%20a%20cheerful%20male%20AI%20avatar%20with%20short%2C%20messy%20hair%20and%20an%20energetic%2C%20confident%20smile.%20He%20should%20be%20wearing%20a%20casual%2C%20yet%20stylish%20outfit%2C%20such%20as%20a%20mustard-colored%20jacket%20and%20black%20jeans.%20His%20skin%20tone%20should%20be%20fair%2C%20and%20his%20facial%20fea.jpg",
            "displayName": "Smith Zain"
        }
    },
    {
        "_id": "673389718faf61de443742e7",
        "capacity": 3,
        "realOdometer": 200000,
        "lastOdometer": 200000,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "106",
        "vin": "9HGBH41JXMN90919",
        "driverCarColor": "Black",
        "driverCarModel": "Nissan Armada",
        "driverCarYear": "2024",
        "driverCarNumber": "1VQTY627",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/673389718faf61de443742e7.png",
        "vehicleTrackingNumber": "D6W256",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Stretcher",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473999983-387627.png"
        },
        "los": "66ba20530dbc459841acbf26",
        "spaceTypeDetails": {
            "title": "Stretcher"
        },
        "spaceType": "66ba20af0dbc459841acbff2",
        "serviceAreas": [
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "fullcut",
        "fuelType": "petrol",
        "gasCardNumber": "000000000",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "6834656b26c1fa7729b9cf6e"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "6834656b26c1fa7729b9cf6f"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "6834656b26c1fa7729b9cf70"
            },
            {
                "isDefault": true,
                "capacity": 3,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "683ed5ad335362928f5e6c9a"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-11-12T16:59:29.087Z",
        "updatedAt": "2025-07-04T13:52:49.503Z",
        "__v": 4,
        "driver": {
            "_id": "66ba2c0434ec68dde0c506de",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731596316411-CREATE~1.JPG",
            "displayName": "Jake Paul"
        }
    },
    {
        "_id": "67360c0e54205cb76210e4a4",
        "capacity": 4,
        "realOdometer": 222222,
        "lastOdometer": 222222,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "106",
        "vin": "6HGBH41JXMN60916",
        "driverCarColor": "Black",
        "driverCarModel": "Honda Accord\t",
        "driverCarYear": "2024",
        "driverCarNumber": "4HGDW782",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/67360c0e54205cb76210e4a4.png",
        "vehicleTrackingNumber": "WBNKZW",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Wheelchair",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473970919-3304578.png"
        },
        "los": "66ba20330dbc459841acbee5",
        "spaceTypeDetails": {
            "title": "Wheelchair"
        },
        "spaceType": "66ba20730dbc459841acbfa1",
        "serviceAreas": [
            "66ba27730dbc459841acc813",
            "67b499518e063a8ba5b24c39"
        ],
        "bodyType": "fullcut",
        "fuelType": "petrol",
        "gasCardNumber": "000000000",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "67cb1817448af41a23d8a397"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "67cb1817448af41a23d8a398"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "67cb1817448af41a23d8a399"
            },
            {
                "isDefault": true,
                "capacity": 4,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "682cc997213bd3a08ae86f62"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-11-14T14:41:18.090Z",
        "updatedAt": "2025-05-26T12:59:40.802Z",
        "__v": 5,
        "driver": {
            "_id": "683463d126c1fa7729b9cb93",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1748263825281-STRETCHER.jpg",
            "displayName": "Mark Jones"
        }
    },
    {
        "_id": "67360f351ef26cc66cd2ec33",
        "capacity": 2,
        "realOdometer": 120000,
        "lastOdometer": 120000,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "101",
        "vin": "1HGBH41JXMN10918",
        "driverCarColor": "White",
        "driverCarModel": "Ford Transit",
        "driverCarYear": "2021",
        "driverCarNumber": "8YBFT312",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/67360f351ef26cc66cd2ec33.png",
        "vehicleTrackingNumber": "78ZVSU",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Ambulatory",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png"
        },
        "los": "66ba20410dbc459841acbefd",
        "spaceTypeDetails": {
            "title": "Ambulatory"
        },
        "spaceType": "66ba20910dbc459841acbfd7",
        "serviceAreas": [
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "fullcut",
        "fuelType": "petrol",
        "gasCardNumber": "",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45"
        ],
        "capacities": [
            {
                "isDefault": true,
                "capacity": 2,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "67360f351ef26cc66cd2ec34"
            },
            {
                "isDefault": true,
                "capacity": 2,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "67360f351ef26cc66cd2ec35"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-11-14T14:54:45.889Z",
        "updatedAt": "2025-02-18T06:42:08.112Z",
        "__v": 0,
        "driver": {
            "_id": "67877c68f2265c0560737368",
            "profileImageURL": "",
            "displayName": "Carol D. Cayton"
        }
    },
    {
        "_id": "673610551ef26cc66cd2ed89",
        "capacity": 5,
        "realOdometer": 222222,
        "lastOdometer": 96850,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "102",
        "vin": "2HGBH41JXMN20912",
        "driverCarColor": "Black",
        "driverCarModel": "Chevrolet Suburban",
        "driverCarYear": "2020",
        "driverCarNumber": "7XDMR461",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/673610551ef26cc66cd2ed89.png",
        "vehicleTrackingNumber": "S5CNHY",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Wheelchair",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473970919-3304578.png"
        },
        "los": "66ba20330dbc459841acbee5",
        "spaceTypeDetails": {
            "title": "Wheelchair"
        },
        "spaceType": "66ba20730dbc459841acbfa1",
        "serviceAreas": [
            "66ba27730dbc459841acc813",
            "67b499518e063a8ba5b24c39"
        ],
        "bodyType": "minicut",
        "fuelType": "diesel",
        "gasCardNumber": "87654321",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "67cb1885448af41a23d8a8f7"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "67cb1885448af41a23d8a8f8"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "67cb1885448af41a23d8a8f9"
            },
            {
                "isDefault": true,
                "capacity": 5,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "67cb1885448af41a23d8a8fa"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-11-14T14:59:33.770Z",
        "updatedAt": "2025-07-02T14:54:37.311Z",
        "__v": 1,
        "driver": {
            "_id": "678e40b7d63f26ae11db31e8",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/drivers/1743193981500-img1.png",
            "displayName": "Talha Bukhari"
        }
    },
    {
        "_id": "673610c81ef26cc66cd2ee54",
        "capacity": 4,
        "realOdometer": 110000,
        "lastOdometer": 110000,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "103",
        "vin": "3HGBH41JXMN30913",
        "driverCarColor": "Red",
        "driverCarModel": "Ram 1500\t",
        "driverCarYear": "2019\t",
        "driverCarNumber": "9YFDK202",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/673610c81ef26cc66cd2ee54.png",
        "vehicleTrackingNumber": "HW48XA",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Stretcher",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473999983-387627.png"
        },
        "los": "66ba20530dbc459841acbf26",
        "spaceTypeDetails": {
            "title": "Stretcher"
        },
        "spaceType": "66ba20af0dbc459841acbff2",
        "serviceAreas": [
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "minicut",
        "fuelType": "diesel",
        "gasCardNumber": "13579846",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45"
        ],
        "capacities": [
            {
                "isDefault": true,
                "capacity": 4,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "673610c81ef26cc66cd2ee55"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2024-11-14T15:01:28.774Z",
        "updatedAt": "2025-05-23T13:33:33.560Z",
        "__v": 0,
        "driver": {
            "_id": "678e3e6031d535095d5626ce",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/drivers/1748007272191-newProfilePicture.png",
            "displayName": "Johny Bravo"
        }
    },
    {
        "_id": "678f9360b717188e6773fdb5",
        "capacity": 7,
        "realOdometer": 550050,
        "lastOdometer": 550050,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "101",
        "vin": "1HGBH41JXMN10918",
        "driverCarColor": "White",
        "driverCarModel": "Ford Transit",
        "driverCarYear": "2021",
        "driverCarNumber": "8YBFT312",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/678f9360b717188e6773fdb5.png",
        "vehicleTrackingNumber": "TLMM2C",
        "status": "active",
        "owner": {
            "name": "Talha Bukhari",
            "address": "Lahore",
            "phone": "5404790523",
            "business": "Bukhari",
            "licenseNo": "0176",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Ambulatory",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png"
        },
        "los": "66ba20410dbc459841acbefd",
        "spaceTypeDetails": {
            "title": "Ambulatory"
        },
        "spaceType": "66ba20910dbc459841acbfd7",
        "serviceAreas": [
            "66ba27730dbc459841acc813",
            "67b499518e063a8ba5b24c39"
        ],
        "bodyType": "fullcut",
        "fuelType": "hybrid",
        "gasCardNumber": "176",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad",
            "67efc9daffed8a72a9deb8cd",
            "68370a609dec398d11679ef5"
        ],
        "capacities": [
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "683da415335362928f5e3dd3"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "683da415335362928f5e3dd4"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "683da415335362928f5e3dd5"
            },
            {
                "isDefault": true,
                "capacity": 7,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "683da415335362928f5e3dd6"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2025-01-21T12:30:24.502Z",
        "updatedAt": "2025-06-02T13:16:05.614Z",
        "__v": 1,
        "driver": {
            "_id": "66c85739531bc79aa852de52",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731596363393-CREATE~3.JPG",
            "displayName": "Sanchez Alcaraz"
        }
    },
    {
        "_id": "67cb1872448af41a23d8a7ff",
        "capacity": 6,
        "realOdometer": 222222,
        "lastOdometer": 222222,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "106",
        "vin": "000000000",
        "driverCarColor": "Black",
        "driverCarModel": "2008",
        "driverCarYear": "2024",
        "driverCarNumber": "JN8AS5MVXDW600713",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/67cb1872448af41a23d8a7ff.png",
        "vehicleTrackingNumber": "KVCKNV",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Wheelchair",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473970919-3304578.png"
        },
        "los": "66ba20330dbc459841acbee5",
        "spaceTypeDetails": {
            "title": "Wheelchair"
        },
        "spaceType": "66ba20730dbc459841acbfa1",
        "serviceAreas": [
            "67b499518e063a8ba5b24c39",
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "fullcut",
        "fuelType": "diesel",
        "gasCardNumber": "",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad"
        ],
        "capacities": [
            {
                "capacity": 5,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "67cb1872448af41a23d8a800"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "67cb1872448af41a23d8a801"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "67cb1872448af41a23d8a802"
            },
            {
                "isDefault": true,
                "capacity": 6,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "67cb198f448af41a23d8b3e6"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2025-03-07T16:01:54.354Z",
        "updatedAt": "2025-05-25T10:45:50.827Z",
        "__v": 1,
        "driver": {
            "_id": "66c8585c531bc79aa852de79",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731596257160-DESIGN~3.JPG",
            "displayName": "Sergi Vascas"
        }
    },
    {
        "_id": "6834685926c1fa7729b9dba3",
        "capacity": 3,
        "realOdometer": 0,
        "lastOdometer": 0,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "TR-324",
        "vin": "00000000",
        "driverCarColor": "Black",
        "driverCarModel": "Honda Accord",
        "driverCarYear": "2006",
        "driverCarNumber": "NA",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/6834685926c1fa7729b9dba3.png",
        "vehicleTrackingNumber": "P62QXV",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Ambulatory",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png"
        },
        "los": "66ba20410dbc459841acbefd",
        "spaceTypeDetails": {
            "title": "Ambulatory"
        },
        "spaceType": "66ba20910dbc459841acbfd7",
        "serviceAreas": [
            "66ba27730dbc459841acc813",
            "67b499518e063a8ba5b24c39"
        ],
        "bodyType": "fullcut",
        "fuelType": "petrol",
        "gasCardNumber": "NA",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "",
            "height": "",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "66ba1fbf0dbc459841acbe45",
            "6729e9427781d405bf149e72",
            "676d2ace85557213f25f31f3",
            "67b738f2140023fef32178ad",
            "67efc9daffed8a72a9deb8cd",
            "68370a609dec398d11679ef5"
        ],
        "capacities": [
            {
                "capacity": 3,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "6834685926c1fa7729b9dba4"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20730dbc459841acbfa1",
                "_id": "6834685926c1fa7729b9dba5"
            },
            {
                "capacity": 1,
                "spaceType": "66ba20af0dbc459841acbff2",
                "_id": "683da420335362928f5e3e26"
            },
            {
                "isDefault": true,
                "capacity": 3,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "683da420335362928f5e3e27"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2025-05-26T13:10:49.875Z",
        "updatedAt": "2025-06-02T13:16:16.841Z",
        "__v": 1,
        "driver": {
            "_id": "66c8aa173ca9406b09a4495b",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1731599289472-DESIGN~3.JPG",
            "displayName": "Arda Guler"
        }
    },
    {
        "_id": "68503405def0c9548b60c7b7",
        "capacity": 5,
        "realOdometer": 2000,
        "lastOdometer": 0,
        "projectedOdometer": 0,
        "first": 0,
        "united": 0,
        "lcp": 0,
        "logisticscare": 0,
        "tncarrier": 0,
        "setiDecall": "106",
        "vin": "9HGBH41JXMN90919",
        "driverCarColor": "Black",
        "driverCarModel": "Nissan Armada",
        "driverCarYear": "2024",
        "driverCarNumber": "1VQTY627",
        "qrImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/fleets/68503405def0c9548b60c7b7.png",
        "vehicleTrackingNumber": "7YR6KE",
        "status": "active",
        "owner": {
            "name": "",
            "address": "",
            "phone": "",
            "business": "",
            "licenseNo": "",
            "latitude": null,
            "longitude": null
        },
        "source": "panel",
        "losDetails": {
            "title": "Ambulatory",
            "profileImageURL": "https://awmtdev.s3.us-west-1.amazonaws.com/proTips-users/1723473985034-3774270.png"
        },
        "los": "66ba20410dbc459841acbefd",
        "spaceTypeDetails": {
            "title": "Ambulatory"
        },
        "spaceType": "66ba20910dbc459841acbfd7",
        "serviceAreas": [
            "66ba27730dbc459841acc813"
        ],
        "bodyType": "minicut",
        "fuelType": "octane",
        "gasCardNumber": "13579846",
        "limitation": "",
        "notes": "",
        "dimensions": {
            "width": "55",
            "height": "100",
            "length": "",
            "groundClearance": "",
            "bedLength": "",
            "rampWidth": ""
        },
        "equipments": [
            "66ba2b9334ec68dde0c504f4"
        ],
        "fundingSources": [
            "67b738f2140023fef32178ad"
        ],
        "capacities": [
            {
                "isDefault": true,
                "capacity": 5,
                "spaceType": "66ba20910dbc459841acbfd7",
                "_id": "6852b905def0c9548b60dce6"
            }
        ],
        "company": "66ba1f020dbc459841acbd74",
        "createdAt": "2025-06-16T15:11:01.491Z",
        "updatedAt": "2025-06-18T13:03:01.665Z",
        "__v": 1
    }
]
}