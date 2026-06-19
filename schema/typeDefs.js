import { gql } from "apollo-server-express";

export const typeDefs = gql`

type Product {
  _id: ID!
  productName: String!
  description: String!
  category: String!
  discountPrice: Float
  price: Float!
  brand: String!
  stock: Int
}

type CategoryCount {
  category: String
  total: Int
}

type ProductStats {
  totalProduct: Int
  avgPrice: Float
}

type CheapestProductResponse {
  stats: ProductStats
  cheapestProducts: [Product]
}

type HighestPriceEachCategory {
  category: String!
  product: Product
}

type AvgPrice {
  category: String
  avgPrice: Float
}

 type Query {
  getProducts: [Product]
  getProduct(id: ID!): Product

  pricegt100:[Product]
  categorywies:[Product]   
  displayProductNameAndPriceWithHideID:[Product]
  SortProductByPrice:[Product]
  ProductStockZero:[Product]
  CountProductsEachCategory:[CategoryCount]
  AvgPriceEachcategory:[AvgPrice]
  MostExpensiveProducts5:[Product]
  StockIsGT10AndPriceLT500:[Product]
  SearchProduct:[Product]
  CategoryOfStockAndSortHighest:[CategoryCount]
  HighestPriceEachCategory: [HighestPriceEachCategory]
  AddNewField:[Product]
  pagination:[Product]
  AvgAndNumOfProCheapestProductPrice:CheapestProductResponse
}

  type Mutation {

    createProduct(
      productName: String!
      description: String!
      category: String!
      brand: String          
      price: Float!
      stock: Int
    ): Product

    updateProduct(
      id: ID!
     productName: String!
      description: String!
      category: String!
      brand: String          
      price: Float!
      stock: Int
    ): Product

    deleteProduct(id: ID!): String
  }
`;