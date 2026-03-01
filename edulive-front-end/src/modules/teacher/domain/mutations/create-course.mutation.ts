import { gql } from 'graphql-request'

export const CREATE_COURSE = gql`
  mutation CreateCourse(
    $name: String!
    $categories: [ID!]!
    $description: String!
    $price: Float!
    $cover: Upload!
    $intro: Upload!
    $options: CourseOptionsType
  ) {
    createCourse(
      course: {
        name: $name
        categories: $categories
        cover: $cover
        description: $description
        intro: $intro
        price: $price
        options: $options
      }
    ) {
      id
    }
  }
`
