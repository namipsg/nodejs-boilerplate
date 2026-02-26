import dayjs from 'dayjs';
import config from '../../src/config/config.js';
import { tokenTypes } from '../../src/config/tokens.js';
import tokenService from '../../src/services/token.service.js';
import { userOne, admin } from './user.fixture.js';

const accessTokenExpires = dayjs().add(config.jwt.accessExpirationMinutes, 'minute');
const userOneAccessToken = tokenService.generateToken(userOne._id, accessTokenExpires, tokenTypes.ACCESS);
const adminAccessToken = tokenService.generateToken(admin._id, accessTokenExpires, tokenTypes.ACCESS);

export { userOneAccessToken, adminAccessToken };
