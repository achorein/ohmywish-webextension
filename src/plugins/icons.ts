import type { App } from 'vue';
import { library } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import {
  faChevronDown,
  faChevronUp,
  faCircleCheck,
  faEye,
  faEyeSlash,
  faImage,
  faRightToBracket,
  faSpinner,
  faStar,
  faThumbsUp,
  faUser,
  faUserCircle,
} from '@fortawesome/free-solid-svg-icons';

library.add(
  faChevronDown,
  faChevronUp,
  faCircleCheck,
  faEye,
  faEyeSlash,
  faImage,
  faRightToBracket,
  faSpinner,
  faStar,
  faThumbsUp,
  faUser,
  faUserCircle,
);

export function registerIcons(app: App): void {
  app.component('FontAwesomeIcon', FontAwesomeIcon);
}
