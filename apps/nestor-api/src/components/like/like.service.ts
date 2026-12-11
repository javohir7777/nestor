import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LikeInput } from '../../libs/dto/like/like.input';
import { T } from '../../libs/types/comman';
import { Message } from '../../libs/enums/common.enum';
import { MeLiked } from '../../libs/dto/like/like';

@Injectable()
export class LikeService {
	constructor(@InjectModel('Like') private readonly LikeModel: Model<Comment>) {}

	public async likeToggle(input: LikeInput): Promise<number> {
		const search: T = { memberId: input.memberId, likeRefId: input.likeRefId, likeGroup: input.likeGroup },
			exist = await this.LikeModel.findOne(search).exec();
		let modifier = 1;

		if (exist) {
			await this.LikeModel.findOneAndDelete(search).exec();
			modifier = -1;
		} else {
			try {
				await this.LikeModel.create(search);
			} catch (err) {
				console.log('Error, Service.model:', err instanceof Error ? err.message : err);
				throw new BadRequestException(Message.CREATE_FAILED);
			}
		}

		console.log(`- Like modifier ${modifier} -`);

		return modifier;
	}

	public async checkLikeExistence(input: LikeInput): Promise<MeLiked[]> {
		const { memberId, likeRefId } = input;
		const result = await this.LikeModel.findOne({ memberId, likeRefId }).exec();
		return result ? [{ memberId, likeRefId, myFavorite: true }] : [];
	}
}
