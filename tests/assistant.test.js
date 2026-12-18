import test from 'node:test';import assert from 'node:assert/strict';import {studyReply} from '../public/model.js';
test('study plans and quizzes get relevant fallback guidance',()=>{assert.match(studyReply('Make a plan'),/study blocks/);assert.match(studyReply('Give me a quiz'),/Practice question/)});
