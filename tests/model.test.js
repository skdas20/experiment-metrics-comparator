import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('pairs on IDs rather than row positions',()=>assert.match(analyze(['a|1\nb|5','b|4\na|3']),/`a`: \+2\.0000[\s\S]*`b`: -1\.0000/));
test('rejects duplicates and incomplete pairing',()=>{
 assert.throws(()=>analyze(['a|1\na|2','a|2']),/unique/);
 assert.throws(()=>analyze(['a|1','b|2']),/same non-empty set/);
});
test('median paired change is the middle difference for an odd number of pairs',()=>{
 assert.match(analyze(['a|1\nb|1\nc|1','c|4\na|2\nb|3']),/Median paired change: \+2\.0000/);
});
test('median paired change averages the two middle differences for an even number of pairs',()=>{
 assert.match(analyze(['a|1\nb|1\nc|1\nd|1','d|4\nb|2\na|8\nc|3']),/Median paired change: \+2\.5000/);
});
