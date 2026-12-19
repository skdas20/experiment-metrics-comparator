# How do I use Experiment Metrics Comparator?

Record the same observations under both conditions and use a stable ID for each. Check the units and whether a larger value is desirable. The summary reports observed differences without making a statistical inference.

The report includes a mean and a median paired change. Both describe the per-ID differences (candidate minus baseline). The median is the middle difference after sorting them from smallest to largest; with an even number of pairs it is the average of the two middle differences. Because it does not add up every difference, a single unusually large or small change moves the median less than the mean, so the two numbers are useful to read together.

## Example: processing duration

For processing duration in milliseconds, lower is better. Paste these fictional observations into the two inputs, then select **Compare observations**.

**Baseline observations**

```text
job-a|120
job-b|180
```

**Candidate observations**

```text
job-b|140
job-a|100
```

The baseline mean is 150 ms and the candidate mean is 120 ms. The mean paired change is -30 ms (candidate minus baseline), so the candidate was faster on average for these two observations. The comparator reports the difference; it does not choose a winner.
