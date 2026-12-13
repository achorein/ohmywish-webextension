import type { DestinationList, SessionUser } from '../types';
import { displayName } from './displayName';

export function asPersonalList(user: SessionUser): DestinationList {
  return {
    id: user.id ?? 'me',
    hashcode: user.hashcode,
    name: displayName(user),
    type: 'personal',
    avatarUrl: user.avatarUrl,
    isFavorite: true,
    firstname: user.firstname,
    lastname: user.lastname,
  };
}
