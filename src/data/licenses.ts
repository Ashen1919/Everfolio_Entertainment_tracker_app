export interface OpenSourceLicense {
  name: string;
  version: string;
  license: 'MIT' | 'ISC';
  repository: string;
}

const MIT_LICENSE_TEXT = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const ISC_LICENSE_TEXT = `Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`;

export function getLicenseBody(license: OpenSourceLicense['license']): string {
  return license === 'ISC' ? ISC_LICENSE_TEXT : MIT_LICENSE_TEXT;
}

/**
 * Installed production dependencies sourced from package.json & node_modules metadata.
 */
export const OPEN_SOURCE_LICENSES: OpenSourceLicense[] = [
  {
    name: 'expo',
    version: '58.1.1',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-router',
    version: '58.0.34',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-constants',
    version: '58.0.16',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-image',
    version: '58.0.19',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-linear-gradient',
    version: '58.0.4',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-status-bar',
    version: '58.0.5',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'expo-web-browser',
    version: '58.1.0',
    license: 'MIT',
    repository: 'https://github.com/expo/expo',
  },
  {
    name: 'lucide-react-native',
    version: '1.91.0',
    license: 'ISC',
    repository: 'https://github.com/lucide-icons/lucide',
  },
  {
    name: 'nativewind',
    version: '4.2.7',
    license: 'MIT',
    repository: 'https://github.com/nativewind/nativewind',
  },
  {
    name: 'react',
    version: '19.3.0',
    license: 'MIT',
    repository: 'https://github.com/react/react',
  },
  {
    name: 'react-native',
    version: '0.88.1',
    license: 'MIT',
    repository: 'https://github.com/react/react-native',
  },
  {
    name: 'react-native-gesture-handler',
    version: '3.3.0',
    license: 'MIT',
    repository: 'https://github.com/software-mansion/react-native-gesture-handler',
  },
  {
    name: 'react-native-reanimated',
    version: '4.7.1',
    license: 'MIT',
    repository: 'https://github.com/software-mansion/react-native-reanimated',
  },
  {
    name: 'react-native-safe-area-context',
    version: '5.11.1',
    license: 'MIT',
    repository: 'https://github.com/appandflow/react-native-safe-area-context',
  },
  {
    name: 'react-native-screens',
    version: '4.30.1',
    license: 'MIT',
    repository: 'https://github.com/software-mansion/react-native-screens',
  },
  {
    name: 'react-native-svg',
    version: '15.16.0',
    license: 'MIT',
    repository: 'https://github.com/software-mansion/react-native-svg',
  },
];
