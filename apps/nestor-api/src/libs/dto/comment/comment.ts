import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Types } from 'mongoose';
import { CommentGroup, CommentStatus } from '../../../../../../../nestor/apps/nestor-api/src/libs/enums/comment.enum';
import { Member, TotalCounter } from '../../../../../../../nestor/apps/nestor-api/src/libs/dto/member/member';

@ObjectType()
export class Comment {
	@Field(() => String)
	_id: Types.ObjectId;

	@Field(() => CommentStatus)
	commentStatus: CommentStatus;

	@Field(() => CommentGroup)
	commentGroup: CommentGroup;

	@Field(() => String)
	commentContent: string;

	@Field(() => String)
	commentRefId: Types.ObjectId;

	@Field(() => String)
	memberId: Types.ObjectId;

	@Field(() => Date)
	createdAt: Date;

	@Field(() => Date)
	updatedAt: Date;

	/** from aggregation **/

	@Field(() => Member, { nullable: true })
	memberData?: Member;
}

@ObjectType()
export class Comments {
	@Field(() => [Comment])
	list: Comment[];

	@Field(() => [TotalCounter], { nullable: true })
	metaCounter: TotalCounter[];
}
