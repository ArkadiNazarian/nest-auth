import { SetMetadata } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '../../constants/im.constants.js';

export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);