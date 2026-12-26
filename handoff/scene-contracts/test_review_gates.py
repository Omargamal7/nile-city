"""Regression checks for the exact PR #55 historical continuation reviewer gate.
Run: python3 handoff/scene-contracts/test_review_gates.py
All changes below are synthetic in-memory fixtures; no registry file is edited.
"""
import copy
import unittest
import check

class ReviewGateTests(unittest.TestCase):
    def setUp(self):
        self.original=check.REG
        check.REG=copy.deepcopy(self.original)
        check.SC=check.REG['scenes']
        check.bad.clear()

    def tearDown(self):
        check.REG=self.original
        check.SC=self.original['scenes']
        check.bad.clear()

    def failures(self):
        check.bad.clear()
        check.allocation()
        return '\n'.join(check.bad)

    def test_actual_historical_reviewers_remain_valid(self):
        self.assertEqual(check.REG['packages']['areas']['reviewers']['rest'],['Gemini','Helium'])
        for n in ('area-divide','factor-tree','number-lists'):
            self.assertEqual(tuple(check.reviewers(n)),('Gemini','GPT-6.2'))
        self.assertEqual(self.failures(),'')

    def test_historical_scene_cannot_lose_original_pass(self):
        for n in ('area-divide','factor-tree','number-lists'):
            r=check.REG['reviews'][n]
            old=r.pop('GPT-6.2')
            r['Helium']=old
            self.assertIn(n+' is done without the review of GPT-6.2',self.failures())
            del r['Helium']
            r['GPT-6.2']=old

    def test_new_areas_batch_requires_current_reviewers(self):
        for n in ('long-division','written-times','tenth-square'):
            r=check.REG['reviews'][n]
            old=r.pop('Helium')
            r['GPT-6.2']=old
            self.assertIn(n+' is done without the review of Helium',self.failures())
            del r['GPT-6.2']
            r['Helium']=old

    def test_future_scene_one_review_is_insufficient(self):
        n='tile-rectangles'
        self.assertNotIn(n,check.HISTORICAL_CONTINUATION)
        check.SC[n]['status']='done'
        check.REG['reviews'][n]={'Gemini':'https://github.com/Omargamal7/nile-city/pull/1#issuecomment-1'}
        self.assertIn(n+' is done without the review of Helium',self.failures())

    def test_author_self_approval_is_rejected(self):
        for n in ('area-divide','long-division','tile-rectangles'):
            check.REG['reviews'].setdefault(n,{})['Dot']='https://github.com/Omargamal7/nile-city/pull/1#issuecomment-999'
            self.assertIn(n+' is approved by its own animator',self.failures())

    def test_same_comment_cannot_count_as_two_passes(self):
        n='long-division';r=check.REG['reviews'][n];r['Helium']=r['Gemini']
        self.assertIn(n+' two reviews are the same link',self.failures())

    def test_unmerged_historical_name_cannot_use_old_gate(self):
        check.SC['area-divide']['status']='drawing'
        self.assertEqual(tuple(check.reviewers('area-divide')),('Gemini','Helium'))

    def test_first_pilot_preserves_original_reviewers(self):
        self.assertEqual(set(check.reviewers('area-cut')),{'Claude','Duet'})
        self.assertEqual(self.failures(),'')

if __name__=='__main__':
    unittest.main()
