import { Field, ID as GqlId, ObjectType, PartialType } from '@nestjs/graphql'
import { ID } from 'src/core/types/id'
import { UserType } from 'src/modules/user/infrastructure/graphql/types/user.type'
import { CategoryType } from 'src/modules/category/infrastructure/graphql/types/category.type'
import { ReviewType } from 'src/modules/review/infrastructure/graphql/types/review.type'
import {
  CourseDetailsType,
  LiveCourseDetailsType,
  RegularCourseDetailsType,
} from './course-details.type'

@ObjectType()
export class CourseType {
  @Field(() => GqlId)
  id: ID
  @Field()
  name: string
  @Field()
  authorId: ID
  @Field()
  price: number
  @Field(() => [String])
  cover: string[]
  @Field(() => [String])
  intro: string[]
  @Field()
  description: string
  @Field()
  totalReviews: number
  @Field()
  rate: number
  @Field()
  type: string

  @Field(() => Boolean, { nullable: true })
  isEnrolled?: true

  @Field(() => Boolean, { nullable: true })
  isAddedToCart?: true
}

@ObjectType()
export class PopulatedCourseType extends PartialType(CourseType) {
  @Field(() => UserType)
  author: UserType

  @Field(() => [CategoryType])
  categories: CategoryType[]

  @Field(() => [ReviewType])
  reviews: ReviewType[]

  @Field(() => CourseDetailsType)
  details: RegularCourseDetailsType | LiveCourseDetailsType
}
