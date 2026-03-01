import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { CurrentUser } from 'src/core/infrastructure/graphql/decorators/current-user.decorator'
import {
  Role,
  UseAuthGuard,
} from 'src/core/infrastructure/graphql/guards/roles.guard'
import { ID } from 'src/core/types/id'
import { AddReviewUseCase } from '../domain/usecases/add-review.usecase'
import { DeleteReviewUseCase } from '../domain/usecases/delete-review.usecase'
import { GetReviewsUseCase } from '../domain/usecases/get-reviews.usecase'
import { UpdateReviewUseCase } from '../domain/usecases/update-review.usecase'
import { ReviewType } from '../infrastructure/graphql/types/review.type'
import { AddReviewInput } from '../infrastructure/graphql/validation/add-review.input'
import { DeleteReviewInput } from '../infrastructure/graphql/validation/delete-review.input'
import { GetReviewsInput } from '../infrastructure/graphql/validation/get-reviews.input'
import { UpdateReviewInput } from '../infrastructure/graphql/validation/update-review.input'

@Resolver()
export class ReviewResolver {
  constructor(
    private readonly getReviewsUseCase: GetReviewsUseCase,
    private readonly addReviewUseCase: AddReviewUseCase,
    private readonly updateReviewUseCase: UpdateReviewUseCase,
    private readonly deleteReviewUseCase: DeleteReviewUseCase,
  ) {}

  @Query(() => [ReviewType])
  reviews(@Args('data') { courseId }: GetReviewsInput) {
    return this.getReviewsUseCase.execute(courseId)
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => ReviewType)
  addReview(@Args('review') review: AddReviewInput, @CurrentUser() userId: ID) {
    return this.addReviewUseCase.execute({ ...review, userId })
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => ReviewType)
  updateReview(
    @Args('review') review: UpdateReviewInput,
    @CurrentUser() userId: ID,
  ) {
    return this.updateReviewUseCase.execute({
      ...review,
      userId,
    })
  }

  @UseAuthGuard([Role.USER])
  @Mutation(() => ReviewType)
  deleteReview(
    @Args('review') { reviewId }: DeleteReviewInput,
    @CurrentUser() userId: ID,
  ) {
    return this.deleteReviewUseCase.execute({ reviewId, userId })
  }
}
