import Product from "../models/Product.js";

export const resolvers = {
  Query: {
    getProducts: async () => {
      return await Product.find();
    },

    getProduct: async (_, { id }) => {
      return await Product.findById(id);
    },

    pricegt100: async () => {
      return await Product.aggregate([
        {
          $match: { price: { $gt: 100 } }
        }
      ]);
    },

    categorywies: async () => {
      return await Product.aggregate([
        { $match: { category: "electronics" } }
      ]);
    },

    displayProductNameAndPriceWithHideID: async () => {
      return await Product.aggregate([
        {
          $project: {
            _id: 0,
            productName: 1,
            description: 1,
            category: 1,
            price: 1,
            brand: 1,
            stock: 1
          }
        }
      ]);
    },

    SortProductByPrice: async () => {
      return await Product.aggregate([
        { $sort: { price: 1 } }
      ])
    },

    ProductStockZero: async () => {
      return await Product.aggregate([
        { $match: { stock: { $eq: 0 } } }
      ])
    },

    CountProductsEachCategory: async () => {
      return await Product.aggregate([
        {
          $group: {
            _id: "$category",
            total: { $sum: 1 }
          }
        },
        {
          $project: {
            _id: 0,
            category: "$_id",
            total: 1
          }
        }
      ]);
    },

    AvgPriceEachcategory: async () => {
      return await Product.aggregate([
        {
          $group: {
            _id: "$category",
            avgPrice: { $avg: "$price" }
          }
        },
        {
          $project: {
            _id: 0,
            category: "$_id",
            avgPrice: 1
          }
        }
      ]);
    },

    MostExpensiveProducts5: async () => {
      return await Product.aggregate(
        [
          {
            $sort: { price: -1 }
          },
          { $limit: 5 }
        ]
      )
    },

    StockIsGT10AndPriceLT500: async () => {
      return await Product.aggregate([
        {
          $match: {
            stock: { $gt: 10 },
            price: { $lt: 500 }
          }
        }])
    },

    SearchProduct: async () => {
      return await Product.find({
        productName: {
          $regex: "mouse",
          $options: "i"
        }
      });
    },

    CategoryOfStockAndSortHighest: async () => {
      return await Product.aggregate([
        {
          $group: {
            _id: "$category",
            total: { $sum: "$stock" }
          }
        },
        {
          $sort: { total: -1 }
        },
        {
          $project: {
            _id: 0,
            category: "$_id",
            total: 1
          }
        }
      ]);
    },

    HighestPriceEachCategory: async () => {
      return await Product.aggregate([
        { $sort: { price: -1 } },

        {
          $group: {
            _id: "$category",
            product: { $first: "$$ROOT" }
          }
        },

        {
          $project: {
            category: "$_id",
            product: 1,
            _id: 0
          }
        }
      ]);
    },


    AddNewField: async () => {
      return await Product.aggregate([
        {
          $addFields: {
            discountPrice: {
              $subtract: [
                "$price",
                { $multiply: ["$price", 0.1] }
              ]
            }
          }
        }
      ]);
    },


    pagination: async () => {
      const page = 2;
      const limit = 4;
      return await Product.aggregate([
        {
          $skip: (page - 1) * limit
        },
        {
          $limit: limit
        }
      ]);
    },

    AvgAndNumOfProCheapestProductPrice: async () => {
      const result = await Product.aggregate([
        {
          $facet: {
            stats: [
              {
                $group: {
                  _id: null,
                  totalProduct: { $sum: 1 },
                  avgPrice: { $avg: "$price" }
                }
              }
            ],
            cheapestProducts: [
              { $sort: { price: 1 } },
              { $limit: 3 }
            ]
          }
        }
      ]);

      const stats = result[0]?.stats[0] || {
        totalProduct: 0,
        avgPrice: 0
      };

      const cheapestProducts = result[0]?.cheapestProducts || [];

      return {
        stats,
        cheapestProducts
      };
    },

  },



  Mutation: {
    createProduct: async (_, args) => {
      const product = new Product({
        productName: args.productName,
        description: args.description,
        category: args.category,
        price: args.price,
        brand: args.brand,
        stock: args.stock,
      });

      return await product.save();
    },

    updateProduct: async (_, args) => {
      const { id, ...data } = args;

      return await Product.findByIdAndUpdate(
        id,
        {
          productName: data.productName,
          description: data.description,
          category: data.category,
          price: data.price,
          brand: data.brand,
          stock: data.stock,
        },
        { new: true }
      );
    },

    deleteProduct: async (_, { id }) => {
      await Product.findByIdAndDelete(id);
      return "Product deleted successfully";
    },
  },
};
